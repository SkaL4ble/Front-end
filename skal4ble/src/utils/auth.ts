import secureLocalStorage from "react-secure-storage";

/* ============================================================================
 * Utilitários de autenticação (lado do cliente)
 *
 * ATENÇÃO: nada aqui é uma barreira de segurança de verdade. O JWT é lido SEM
 * verificar a assinatura (isso só o back-end consegue fazer), então quem tem
 * acesso ao navegador pode alterar o conteúdo guardado. Use estas funções só
 * para melhorar a experiência (redirecionar para o login, esconder botões).
 * Quem decide o que cada usuário pode ver ou fazer é sempre o back-end.
 * ========================================================================== */

/** Chave sob a qual o login grava o token no secureLocalStorage. */
const CHAVE_TOKEN = "Token";

/** Um JWT tem 3 partes em base64url separadas por ponto: cabeçalho.payload.assinatura */
const REGEX_JWT = /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/;

/** Tamanho máximo aceito (evita processar lixo gigante guardado no storage). */
const TAMANHO_MAXIMO_TOKEN = 8192;

/** O token é considerado expirado um pouco antes do vencimento real. */
const MARGEM_EXPIRACAO_SEGUNDOS = 10;

/** Nomes de claim onde o id do usuário pode vir (o primeiro encontrado vale). */
const CHAVES_ID_PAYLOAD = [
  "usuarioId",
  "userId",
  "id",
  "sub",
  "nameid",
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier",
];

/** Nomes de claim onde o perfil (role) pode vir. */
const CHAVES_ROLE_PAYLOAD = [
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role",
  "role",
  "roles",
];

const PERFIL_TECH_LEAD = "tech lead";

type PayloadJwt = Record<string, unknown>;

const estaNoNavegador = () => typeof window !== "undefined";

/* ================================== */
/*   Leitura e validação do token     */
/* ================================== */

/**
 * Devolve o JWT guardado, já "limpo" (sem "Bearer " e sem aspas), ou null se
 * não existir ou não tiver o formato de um JWT. Não verifica expiração.
 * Pode ser usado pelo interceptor do axios: `Authorization: Bearer ${token}`.
 */
export function obterToken(): string | null {
  if (!estaNoNavegador()) return null; // no servidor (SSR) não há storage

  let bruto: unknown;
  try {
    bruto = secureLocalStorage.getItem(CHAVE_TOKEN);
  } catch {
    return null;
  }
  if (!bruto) return null;

  // O token pode estar guardado como texto ou como objeto { token | accessToken | jwt }
  let token = "";
  if (typeof bruto === "string") {
    token = bruto;
  } else if (typeof bruto === "object") {
    const obj = bruto as Record<string, unknown>;
    const candidato = obj.token ?? obj.accessToken ?? obj.jwt;
    token = typeof candidato === "string" ? candidato : "";
  }

  // Remove "Bearer " duplicado e aspas que possam ter sobrado do armazenamento
  token = token
    .trim()
    .replace(/^Bearer\s+/i, "")
    .replace(/^"+|"+$/g, "")
    .trim();

  if (!token || token.length > TAMANHO_MAXIMO_TOKEN) return null;
  if (!REGEX_JWT.test(token)) return null;

  return token;
}

/**
 * Lê o conteúdo (payload) do JWT. Não valida a assinatura: apenas decodifica.
 * Devolve null se o payload não for um objeto JSON válido.
 */
function decodificarPayloadJwt(token: string): PayloadJwt | null {
  try {
    const parteDoPayload = token.split(".")[1];
    const base64 = parteDoPayload.replace(/-/g, "+").replace(/_/g, "/");
    const preenchido = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");

    // atob devolve bytes; TextDecoder garante a leitura correta de acentos (UTF-8)
    const bytes = Uint8Array.from(atob(preenchido), (c) => c.charCodeAt(0));
    const payload: unknown = JSON.parse(new TextDecoder("utf-8").decode(bytes));

    // Aceita só objeto simples (rejeita null, arrays e valores soltos)
    if (payload === null || typeof payload !== "object" || Array.isArray(payload)) {
      return null;
    }

    return payload as PayloadJwt;
  } catch {
    return null;
  }
}

/** Token guardado + payload decodificado, ou null se qualquer etapa falhar. */
function obterPayload(): PayloadJwt | null {
  const token = obterToken();
  return token ? decodificarPayloadJwt(token) : null;
}

/** True se o `exp` do token já passou (ou está para passar). Sem `exp` legível, não confia. */
function payloadExpirado(payload: PayloadJwt): boolean {
  const exp = payload.exp;
  if (typeof exp !== "number" || !Number.isFinite(exp)) return true;

  const agoraEmSegundos = Math.floor(Date.now() / 1000);
  return exp - MARGEM_EXPIRACAO_SEGUNDOS <= agoraEmSegundos;
}

/** Procura, na ordem, o primeiro claim de texto ou número entre as chaves informadas. */
function lerClaimTexto(payload: PayloadJwt, chaves: string[]): string | null {
  for (const chave of chaves) {
    const valor = payload[chave];

    if (typeof valor === "string" && valor.trim()) return valor.trim();
    if (typeof valor === "number") return String(valor);
  }

  return null;
}

/* ================================== */
/*   API pública                      */
/* ================================== */

/**
 * True se existe um token com formato de JWT e que ainda não expirou.
 * Não confirma que o back-end o aceita: um 401 da API continua sendo a palavra final.
 */
export function verificarAutenticacao(): boolean {
  const payload = obterPayload();
  return payload !== null && !payloadExpirado(payload);
}

/**
 * Id do usuário logado, lido do token. Serve para filtros e telas.
 * Não verifica expiração: use `verificarAutenticacao()` antes, se precisar.
 */
export function obterUsuarioIdLogado(): string | null {
  const payload = obterPayload();
  return payload ? lerClaimTexto(payload, CHAVES_ID_PAYLOAD) : null;
}

/** Perfis (roles) do usuário logado, lidos do token. */
export function obterPerfisLogado(): string[] {
  const payload = obterPayload();
  if (!payload) return [];

  for (const chave of CHAVES_ROLE_PAYLOAD) {
    const valor = payload[chave];

    if (typeof valor === "string" && valor.trim()) return [valor.trim()];

    if (Array.isArray(valor)) {
      return valor
        .filter((v): v is string => typeof v === "string")
        .map((v) => v.trim())
        .filter(Boolean);
    }
  }

  return [];
}

/**
 * True se o token indica o perfil Tech Lead. Use só para exibir ou esconder
 * partes da tela: o back-end exige a role em cada endpoint e decide de verdade.
 */
export function usuarioEhTechLead(): boolean {
  return obterPerfisLogado().some((perfil) => perfil.toLowerCase() === PERFIL_TECH_LEAD);
}

/** Apaga o token (logout, ou ao detectar sessão expirada). */
export function removerToken(): void {
  if (!estaNoNavegador()) return;
  secureLocalStorage.removeItem(CHAVE_TOKEN);
}
