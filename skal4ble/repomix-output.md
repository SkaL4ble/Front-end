This file is a merged representation of a subset of the codebase, containing files not matching ignore patterns, combined into a single document by Repomix.

<file_summary>
This section contains a summary of this file.

<purpose>
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.
</purpose>

<file_format>
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  - File path as an attribute
  - Full contents of the file
</file_format>

<usage_guidelines>
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.
</usage_guidelines>

<notes>
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching these patterns are excluded: node_modules/**, .next/**, out/**, build/**, public/**, package-lock.json, yarn.lock, pnpm-lock.yaml, .git/**, .env*
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)
</notes>

</file_summary>

<directory_structure>
src/
  @types/
    atuacao.ts
    autenticacao.ts
    cargo.ts
    gameficacao.ts
    metricas.ts
    mock.ts
    novo-projeto-draft.ts
    projeto.ts
    redefinicao-senha.ts
    sonarqube.ts
    tecnologia.ts
    ticket.ts
    usuario.ts
  app/
    (auth)/
      github/
        callback/
          page.tsx
      Login/
        login.module.css
        page.tsx
      redefinicao-senha/
        page.tsx
        redefinir.module.css
      authGuard.tsx
    (sistema)/
      (funcionarios)/
        DetalhesFuncionario/
          [id]/
            detalhes-funcionarios.module.css
            page.tsx
        ListaFuncionarios/
          page.tsx
        NovoFuncionario/
          NF.module.css
          page.tsx
      (projetos)/
        ConfigurarSonarQube/
          ConfigurarSonarQube.module.css
          page.tsx
        DetalhesProjeto/
          [id]/
            DetalhesProjeto.module.css
            page.tsx
        ListaProjetos/
          page.tsx
        NovoProjeto/
          SegundaEtapa/
            page.tsx
          TerceiraEtapa/
            page.tsx
          NP.module.css
          page.tsx
      (treinamento)/
        TrilhaFuncionario/
          page.tsx
          trilha.module.css
      to-do/
        page.tsx
        to-do.module.css
      layout.tsx
      template.tsx
    error.tsx
    globals.css
    layout.tsx
    not-found.tsx
    page.tsx
    providers.tsx
  components/
    ReactBits/
      MicroSlats.tsx
    ui/
      (graficos)/
        pie/
          CustomPieChart.module.css
          CustomPieChart.tsx
      (listas)/
        lista-funcionarios/
          lista.module.css
          lista.tsx
        lista-projetos/
          lista.module.css
          lista.tsx
      api-status/
        ApiStatusState.tsx
      background/
        MicroSlatsBackground.tsx
      date/
        CustomDatePicker.tsx
        DateInput.tsx
      error/
        ErrorScreen.tsx
      filter/
        FilterMenu.tsx
      overview/
        overview.module.css
        overview.tsx
      select/
        CustomSelect.tsx
      sidebar/
        sidebar.module.css
        sidebar.tsx
      ticket/
        ticket.module.css
        ticket.tsx
  context/
    AuthContext.tsx
  hooks/
    projeto.ts
    redefinir-senha.ts
    useConfigurarSonarQube.ts
    useDetalhesFuncionario.ts
    useNovoProjetoPrimeiraEtapa.ts
    useNovoProjetoSegundaEtapa.ts
    useNovoProjetoTerceiraEtapa.ts
  services/
    api/
      api.ts
      atuacaoService.ts
      autenticacaoService.ts
      cargoService.ts
      gameficacaoService.ts
      metricasService.ts
      projetoService.ts
      redefinirSenhaService.ts
      sonarQubeService.ts
      statusProjetoService.ts
      tecnologiaService.ts
      ticketService.ts
      tipoProjetoService.ts
      usuarioService.ts
  utils/
    auth.ts
.gitignore
AGENTS.md
eslint.config.mjs
next.config.ts
package.json
postcss.config.mjs
README.md
tsconfig.json
</directory_structure>

<files>
This section contains the contents of the repository's files.

<file path="src/@types/atuacao.ts">
export interface atuacao{
    atuacaoId: number,
    nomeAtuacao: string
}
</file>

<file path="src/@types/autenticacao.ts">
export interface Login{
    email: string,
    senha: string
}

export interface LoginResponse{
    token: string
}

export interface UsuarioPayload {
    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"?: string,
    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name"?: string,
    "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"?: string,
    "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string,
    exp?: number,
    iss?: string,
    aud?: string
}

export interface UsuarioAuth {
    nome: string,
    email: string,
    usuarioId: string,
    role?: string
}

export interface AuthContextData{
    usuario: UsuarioAuth | null,
    token: string | null,
    loading: boolean,
    login: (dados: Login) => Promise<void>,
    loginGitHub: (code: string) => Promise<void>,
    logout: () => Promise<void>;
}
</file>

<file path="src/@types/cargo.ts">
export interface cargo{
    cargoId: number,
    nomeCargo: string
}
</file>

<file path="src/@types/gameficacao.ts">
export type EloId = 'bronze' | 'prata' | 'ouro' | 'platina';

export interface TrilhaRecomendacao {
  trilhaTreinamentoId: number;
  nomeTrilha: string;
  descricao?: string | null;
  nivel: number;
}

export interface TipoTicketGameficacao {
  tipoTicketId: number;
  nomeTipoTicket: string;
  afinidadeMedia: number;
  experienciaTipoTicket: number;
  nivelTipoTicket: number;
  numeroAtribuicoes: number;
}

export interface RecomendacaoGameficacao {
  tipoTicketId: number;
  nomeTipoTicket: string;
  nivelAtual: number;
  quantidadeTicketsRelacionados: number;
  quantidadeProjetosRelacionados: number;
  pontuacaoDemanda: number;
  trilhas: TrilhaRecomendacao[];
}

export interface GameficacaoFuncionario {
  usuarioId: string;
  experienciaTotal: number;
  nivelGeral: number;
  dataAtualizacao: string;
  tiposTicket: TipoTicketGameficacao[];
  recomendacoes: RecomendacaoGameficacao[];
}

export interface UsuarioResumoTrilha {
  usuarioId: string;
  nomeUsuario: string;
  cargo?: string;
  atuacao?: string;
  tipoUsuario?: string;
}
</file>

<file path="src/@types/metricas.ts">
export interface Metricas {
    usuarioId: string;

    periodoInicio: Date;
    periodoFim: Date;

    ticketsAtribuidos: number;
    ticketsConcluidos: number;

    ticketsAltaConcluidos: number;
    ticketsMediaConcluidos: number;
    ticketsBaixaConcluidos: number;

    pontosQuantidade: number;
    notaQuantidade: number;

    ticketsComPrazo: number;
    ticketsConcluidosNoPrazo: number;
    ticketsConcluidosAtrasados: number;
    ticketsAbertosAtrasados: number;

    diasAtrasoAcumulados: number;
    diasSemAtividade: number;

    notaVelocidade: number;

    qualidadeSonar: number;
    qualidadeManutencao: number | null;
    qualidadeConfiabilidade: number | null;
    qualidadeSeguranca: number | null;

    issuesManutencao: number;
    issuesConfiabilidade: number;
    issuesSeguranca: number;

    dataUltimaQualidadeSonar: Date | null;
    ultimaAtividade: Date | null;

    dataAtualizacao: Date;
}
</file>

<file path="src/@types/mock.ts">
import { Projeto, StatusProjeto, TipoProjeto } from "@/src/@types/projeto";
import { Usuario} from "@/src/@types/usuario";

export const mockStatusProjeto: StatusProjeto[] = [
  { statusProjetoId: 1, nomeStatusProjeto: "Em Andamento" },
  { statusProjetoId: 2, nomeStatusProjeto: "Concluído" },
  { statusProjetoId: 3, nomeStatusProjeto: "Atrasado" },
];

export const mockTipoProjeto: TipoProjeto[] = [
  { tipoProjetoId: 1, nomeTipoProjeto: "Eficiência" },
  { tipoProjetoId: 2, nomeTipoProjeto: "Nivelamento" },
];

export const mockProjetos: Projeto[] = [
  {
    projetoId: "1",
    nome: "Portal Administrativo",
    descricao: "Portal interno de gestão e acompanhamento.",
    linkRepositorio: "https://github.com/org/portal-admin",
    autorId: "1",
    nomeAutor: "Kayo",
    statusId: 1,
    status: "Em Andamento",
    tipoId: 1,
    nomeTipo: "Eficiência",
    prazo: "20/11/2026",
    quantidadeColaboradores: 7,
    dataCriacao: "10/11/2026",
  },
  {
    projetoId: "2",
    nome: "Onboarding Técnico",
    descricao: "Trilha inicial para novos desenvolvedores.",
    linkRepositorio: "https://github.com/org/onboarding-tech",
    autorId: "2",
    nomeAutor: "Mariana Silva",
    statusId: 1,
    status: "Em Andamento",
    tipoId: 2,
    nomeTipo: "Nivelamento",
    prazo: "05/12/2026",
    quantidadeColaboradores: 3,
    dataCriacao: "25/10/2026",
  },
  {
    projetoId: "3",
    nome: "Migração Cloud API",
    descricao: "Migração dos serviços legados para cloud.",
    linkRepositorio: "https://github.com/org/cloud-api",
    autorId: "4",
    nomeAutor: "Beatriz Costa",
    statusId: 2,
    status: "Concluído",
    tipoId: 1,
    nomeTipo: "Eficiência",
    prazo: "28/08/2026",
    quantidadeColaboradores: 6,
    dataCriacao: "02/08/2026",
  },
  {
    projetoId: "4",
    nome: "Design System Interno",
    descricao: "Biblioteca de componentes e tokens de UI.",
    linkRepositorio: "https://github.com/org/design-system",
    autorId: "3",
    nomeAutor: "Lucas Andrade",
    statusId: 2,
    status: "Concluído",
    tipoId: 2,
    nomeTipo: "Nivelamento",
    prazo: "05/09/2026",
    quantidadeColaboradores: 2,
    dataCriacao: "10/08/2026",
  },
  {
    projetoId: "5",
    nome: "Pesquisa de Arquitetura",
    descricao: "Avaliação de padrões e escalabilidade.",
    linkRepositorio: "https://github.com/org/arquitetura-rfc",
    autorId: "1",
    nomeAutor: "Kayo",
    statusId: 1,
    status: "Em Andamento",
    tipoId: 2,
    nomeTipo: "Nivelamento",
    prazo: "10/01/2027",
    quantidadeColaboradores: 0,
    dataCriacao: "01/11/2026",
  },
  {
    projetoId: "6",
    nome: "Automação de Deploy",
    descricao: "Pipelines de CI/CD e rollout automatizado.",
    linkRepositorio: "https://github.com/org/deploy-ci",
    autorId: "2",
    nomeAutor: "Mariana Silva",
    statusId: 3,
    status: "Atrasado",
    tipoId: 1,
    nomeTipo: "Eficiência",
    prazo: "10/10/2026",
    quantidadeColaboradores: 5,
    dataCriacao: "21/08/2026",
  },
];

export const mockUsuarios: Usuario[] = [
  {
    usuarioId: "1",
    nomeUsuario: "Kayo",
    emailPessoal: "kayo.dev",
    tipoUsuario: "Colaborador",
    cargo: "DEV Pleno",
    atuacao: "Full-Stack",
    imagem: "/avatars/kayo.png",
  },
  {
    usuarioId: "2",
    nomeUsuario: "Mariana Silva",
    emailPessoal: "mariana.silva",
    tipoUsuario: "Colaborador",
    cargo: "DEV Sênior",
    atuacao: "Back-End",
    imagem: "/avatars/kayo.png",
  },
  {
    usuarioId: "3",
    nomeUsuario: "Lucas Andrade",
    emailPessoal: "lucas.andrade",
    tipoUsuario: "Colaborador",
    cargo: "DEV Júnior",
    atuacao: "Front-End",
    imagem: "/avatars/kayo.png",
  },
  {
    usuarioId: "4",
    nomeUsuario: "Beatriz Costa",
    emailPessoal: "beatriz.costa",
    tipoUsuario: "Tech Lead",
    cargo: "Tech Lead",
    atuacao: "Full-Stack",
    imagem: "/avatars/kayo.png",
  },
];

export const mockFuncionarios: ListarFuncionarios[] = mockUsuarios.map(
  ({ usuarioId, nomeUsuario, emailPessoal, cargo, atuacao }) => ({
    usuarioId,
    nomeUsuario,
    emailPessoal,
    cargo,
    atuacao,
  })
);
</file>

<file path="src/@types/novo-projeto-draft.ts">
export type TipoLinkDocumentacao = "download" | "redirect";

export interface LinkDocumentacao {
  id: string;
  url: string;
}

export interface Etapa1ProjetoData {
  nome: string;
  tipo: number;
  tecnologias: number[];
  prazo: string;
  status: number;
  linkRepositorio: string;
}

export interface Etapa2EscopoData {
  descricao: string;
  documentacoes: LinkDocumentacao[];
}

export interface Etapa3EquipeData {
  selectedMemberIds: string[];
}

export interface DraftNovoProjeto<TEtapa3 = Etapa3EquipeData> {
  etapaAtual: 1 | 2 | 3;
  etapa1: Etapa1ProjetoData;
  etapa2: Etapa2EscopoData;
  etapa3: TEtapa3;
}

const STORAGE_KEY = "skal4ble:novo-projeto:draft:v1";

export const initialDraftNovoProjeto: DraftNovoProjeto = {
  etapaAtual: 1,
  etapa1: {
    nome: "",
    tipo: 0,
    tecnologias: [],
    prazo: "",
    status: 0,
    linkRepositorio: "",
  },
  etapa2: {
    descricao: "",
    documentacoes: [],
  },
  etapa3: {
    selectedMemberIds: [],
  },
};

export function carregarDraftNovoProjeto(): DraftNovoProjeto {
  if (typeof window === "undefined") return initialDraftNovoProjeto;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return initialDraftNovoProjeto;
    const parsed = JSON.parse(raw) as Partial<DraftNovoProjeto>;

    return {
      etapaAtual: parsed.etapaAtual ?? 1,
      etapa1: {
        ...initialDraftNovoProjeto.etapa1,
        ...parsed.etapa1,
        tecnologias: Array.isArray(parsed.etapa1?.tecnologias)
          ? parsed.etapa1.tecnologias
          : [],
      },
      etapa2: {
        ...initialDraftNovoProjeto.etapa2,
        ...parsed.etapa2,
        documentacoes: Array.isArray(parsed.etapa2?.documentacoes)
          ? parsed.etapa2.documentacoes
          : [],
      },
      etapa3: {
        ...initialDraftNovoProjeto.etapa3,
        ...parsed.etapa3,
        selectedMemberIds: Array.isArray(parsed.etapa3?.selectedMemberIds)
          ? parsed.etapa3.selectedMemberIds
          : [],
      },
    };
  } catch {
    return initialDraftNovoProjeto;
  }
}

export function salvarDraftNovoProjeto(draft: DraftNovoProjeto): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
}

export function limparDraftNovoProjeto(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(STORAGE_KEY);
}
</file>

<file path="src/@types/projeto.ts">
export interface Projeto 
{
  projetoId: string,
  nome: string,
  descricao: string,
  linkRepositorio: string,
  autorId: string,
  nomeAutor: string,
  statusId: number,
  status: string,
  tipoId: number,
  nomeTipo: string,
  prazo: string,
  quantidadeColaboradores: number,
  dataCriacao: string
}

export interface CriarProjeto {
  Nome: string;
  Prazo: string | null;
  Descricao: string | null;
  LinkRepositorio: string;
  StatusProjetoId: number;
  TipoProjetoId: number;
  UsuariosIds: string[];
}

export interface StatusProjeto{
    statusProjetoId: number,
    nomeStatusProjeto: string
}

export interface TipoProjeto{
    tipoProjetoId: number,
    nomeTipoProjeto: string
}
</file>

<file path="src/@types/redefinicao-senha.ts">
export interface solicitacao {
  email: string;
}

export interface redefinicao {
  token: string;
  novaSenha: string;
}
</file>

<file path="src/@types/sonarqube.ts">
export interface IssueSonar {
  chave: string;
  regra: string;
  severidade?: string;
  tipo?: string;
  mensagem: string;
  componente?: string;
  linha?: number | null;
  autor?: string | null;
  status?: string;
  dataCriacao?: string;
  esforcoRemediacao?: string | null;
  comoCorrigir?: string | null;
}
</file>

<file path="src/@types/tecnologia.ts">
export interface Tecnologia{
    tecnologiaId: number,
    nomeTecnologia: string
}
</file>

<file path="src/@types/ticket.ts">
export interface ColaboradorTicket {
  usuarioId: string;
  nomeUsuario: string;
  imagemUsuario: string | null;
}

export interface CreateTicketPayload {
  nomeTicket: string;
  prioridade: number;
  dataCriacao: string;
  dataPrazo: string | null;
  dataEntrega: string | null;
  ativo: boolean;
  usuarioResponsavel: string;
  projetoId: string;
  tipoTicketId: number;
  statusTicketId: number;
}

export interface TicketResponse {
  ticketId: number;
  nomeTicket: string;
  prioridade: number;
  dataCriacao: string;
  dataPrazo: string | null;
  dataEntrega: string | null;
  ativo: boolean;
  usuarioResponsavel: string;
  nomeUsuarioResponsavel: string;
  colaboradores: ColaboradorTicket[];
  projetoId: string;
  nomeProjeto: string;
  tipoTicketId: number;
  nomeTipoTicket: string;
  statusTicketId: number;
  nomeStatusTicket: string;
}

export type UpdateTicketPayload = CreateTicketPayload;
</file>

<file path="src/@types/usuario.ts">
export interface Usuario {
  usuarioId: string;
  nomeUsuario: string;
  emailPessoal: string;
  emailsGit: string[];
  dataAdmissao: string;
  tipoUsuario: string;
  cargo: string;
  atuacao: string;
  imagem: string;
  ativo: boolean;
  tipoUsuarioId: string;
  cargoId: number;
  atuacaoId: number;
  projetosIds: string[];
  ticketsIds: number[];
  tecnologiasIds: number[];
}

export interface ListarUsuarios {
    usuarioId: string,
    nomeUsuario: string,
    emailPessoal: string,
    tipoUsuario?: string,
    cargo: string,
    atuacao: string,
    imagem: string,
}




export interface CriarFuncionario {
    nomeUsuario: string;
    emailPessoal: string;
    nomeGit: string;
    emailsGit: string;
    dataAdmissao?: string | null;
    cargoId: number;
    atuacaoId: number;
    imagem?: string | null;
    aptoAEnsinar?: string | null;
}
</file>

<file path="src/app/(auth)/github/callback/page.tsx">
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

export default function GitHubCallbackPage() {
  const router = useRouter();
  const { loginGitHub } = useAuth();
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("code");
    const oauthError = new URLSearchParams(window.location.search).get("error");

    if (oauthError || !code) {
      setErro("O login com GitHub foi cancelado ou não retornou um código válido.");
      return;
    }

    loginGitHub(code)
      .then(() => router.replace("/ListaProjetos"))
      .catch((error: unknown) => {
        setErro(error instanceof Error ? error.message : "Não foi possível entrar com o GitHub.");
      });
  }, [loginGitHub, router]);

  if (erro) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <section className="max-w-md text-center">
          <h1 className="mb-3 text-xl font-bold">Falha no login com GitHub</h1>
          <p className="mb-5">{erro}</p>
          <button className="big-button" onClick={() => router.replace("/login")}>
            Voltar para o login
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <p>Validando sua conta do GitHub...</p>
    </main>
  );
}
</file>

<file path="src/app/(auth)/Login/login.module.css">
/* ======================== */
/*   Painel Esquerdo (Logo) */
/* ======================== */

.painelLogo {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex: 1;
  padding: 2.5rem;
  z-index: 0;
  background:
    linear-gradient(135deg, rgba(57, 12, 136, 0.86), rgba(113, 14, 200, 0.72)),
    url('/svg/LogoBranca.svg') right center / 113% no-repeat;
  background-color: var(--roxo-escuro2);
}

.overlayConteudo {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  text-align: left;
  gap: 0.35rem;
  width: fit-content;
  max-width: 100%;
  color: var(--branco);
}

.rotuloBoasVindas,
.tituloDestaque {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.08;
  color: var(--branco);
  margin: 0;
  padding: 0;
  white-space: nowrap;
  text-shadow: 2px 3px 0px rgba(17, 14, 0, 0.55);
}

.rotuloBoasVindas {
  font-size: clamp(2.5rem, 4.2vw, 4.5rem);
}

.tituloDestaque {
  font-size: clamp(3.2rem, 5.5vw, 6rem);
  margin-top: 0.75rem;
  color: var(--branco);
  animation: brilhoRoxoLeve 3.5s ease-in-out infinite alternate;
}

@keyframes brilhoRoxoLeve {
  from {
    text-shadow:
      2px 3px 0px rgba(17, 14, 0, 0.55),
      0 0 14px rgba(188, 177, 248, 0.3);
  }
  to {
    text-shadow:
      2px 3px 0px rgba(17, 14, 0, 0.55),
      0 0 26px rgba(188, 177, 248, 0.6);
  }
}

/* =========================== */
/*   Painel Direito (Formulário) */
/* =========================== */

.painelFormulario {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.caixaLogin {
  --github-grafite: #24292f;
  --github-grafite-hover: #343b43;

  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 24rem;
}

.tituloLogin {
  font-size: 3.75rem;
  text-align: center;
  margin: 0 0 2.25rem 0;
}

.formulario {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  width: 100%;
}

/* Wrapper para posicionar os ícones dentro do .input-pill global */
.campoComIcone {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.iconeEsquerda {
  position: absolute;
  left: 1.1rem;
  color: var(--preto);
  pointer-events: none;
}

.inputComIcone {
  width: 100%;
  height: 2.85rem;
  padding-left: 2.85rem;
  padding-right: 1rem;
  background-color: var(--branco);
  color: var(--preto);
  border: none;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.95rem;
  outline: none;
  transition: box-shadow 0.2s ease;
}

.inputComIcone:focus {
  box-shadow: var(--sombra), 0 0 0 2px var(--roxo-escuro1);
}

.inputComIcone::placeholder {
  color: rgba(17, 14, 0, 0.45);
}

.inputSenha {
  padding-right: 2.85rem;
}

/* Reseta o estilo global da tag <button> para o ícone de olho */
.botaoOlho {
  position: absolute;
  right: 1rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  box-shadow: none;
  padding: 0;
  color: var(--preto);
}

.botaoOlho:hover,
.botaoOlho:active {
  background-color: transparent;
  color: var(--roxo-escuro1);
}

/* ============================ */
/*   Recuperar senha e erro     */
/* ============================ */

/* Link de recuperação: logo abaixo do campo de senha, à direita */
.linhaRecuperarSenha {
  display: flex;
  justify-content: flex-end;
  margin-top: 0.15rem;
}

.linkRecuperarSenha {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
  text-decoration: none;
  text-underline-offset: 4px;
  white-space: nowrap;
  transition: color 0.15s ease;
}

.linkRecuperarSenha:hover {
  color: var(--roxo-escuro3);
  text-decoration: underline;
}

.linkRecuperarSenha:focus-visible {
  outline: 2px solid var(--roxo-claro1);
  outline-offset: 3px;
  border-radius: 4px;
}

.mensagemErro {
  margin: 0;
  text-align: center;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
  color: #b3200c;
}

/* ============================ */
/*   Ações, divisor e GitHub    */
/* ============================ */

/* Ação primária */
.acoesLogin {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  margin-top: 0.4rem;
}

.botaoEntrar {
  width: 100%;
  min-height: 2.85rem;
  padding: 0.6rem 1.5rem;
  transition: background-color 0.2s ease, transform 0.15s ease,
    box-shadow 0.2s ease;
}

.botaoEntrar:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: var(--sombra);
}

.botaoEntrar:active:not(:disabled) {
  transform: translateY(0);
}

.botaoEntrar:focus-visible {
  outline: 3px solid var(--roxo-claro1);
  outline-offset: 2px;
}

.botaoEntrar:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

/* Divisor "ou" */
.divisor {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  width: 100%;
  margin: 1.25rem 0;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.divisor::before,
.divisor::after {
  content: "";
  flex: 1;
  height: 1px;
}

.divisor::before {
  background: linear-gradient(90deg, transparent, var(--roxo-escuro1));
}

.divisor::after {
  background: linear-gradient(270deg, transparent, var(--roxo-escuro1));
}

/* Ação secundária: GitHub */
.botaoGitHub {
  width: 100%;
  min-height: 2.85rem;
  justify-content: center;
  gap: 0.7rem;
  padding: 0.6rem 1.5rem;
  background-color: var(--github-grafite);
  color: var(--branco);
  border: 1px solid rgba(255, 253, 244, 0.2);
  border-radius: 12px;
  box-shadow: var(--sombra-suave);
  font-size: 1.05rem;
  font-weight: 700;
  transition: background-color 0.2s ease, transform 0.15s ease,
    box-shadow 0.2s ease;
}

.botaoGitHub:hover:not(:disabled) {
  background-color: var(--github-grafite-hover);
  transform: translateY(-1px);
  box-shadow: var(--sombra);
}

.botaoGitHub:active:not(:disabled) {
  background-color: var(--preto);
  transform: translateY(0);
}

.botaoGitHub:focus-visible {
  outline: 3px solid var(--roxo-claro1);
  outline-offset: 2px;
}

.botaoGitHub:disabled {
  opacity: 0.75;
  cursor: not-allowed;
}

.spinner {
  width: 1.1rem;
  height: 1.1rem;
  border: 2px solid rgba(255, 253, 244, 0.35);
  border-top-color: var(--branco);
  border-radius: 50%;
  animation: girar 0.7s linear infinite;
}

@keyframes girar {
  to {
    transform: rotate(360deg);
  }
}

/* Responsividade (acompanha o flex-direction: column do main no globals.css) */
@media (max-width: 768px) {
  .painelLogo {
    flex: 0.7;
    padding: 1.5rem;
  }

  .tituloLogin {
    font-size: 2.75rem;
    margin-bottom: 1.5rem;
  }
}
</file>

<file path="src/app/(auth)/Login/page.tsx">
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { useRouter } from 'next/navigation';
import estilos from './login.module.css';
import { useAuth } from '@/src/context/AuthContext';

function IconeGitHub({ tamanho = 20 }: { tamanho?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function LoginPage() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregandoGitHub, setCarregandoGitHub] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const { login, loading } = useAuth();
  const router = useRouter();

  const handleLoginGitHub = () => {
    const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID;
    if (!clientId) {
      setErro('Login com GitHub não está configurado.');
      return;
    }

    setErro('');
    setCarregandoGitHub(true);

    const redirectUri = `${window.location.origin}/github/callback`;
    const scope = 'read:user user:email';

    window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}`;
  };

  async function autenticar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErro('');

    try {
      await login({ email, senha });
      router.replace('/ListaProjetos');
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível realizar o login.'
      );
    }
  }

  return (
    <main>
      <section className={estilos.painelLogo}>
        <div className={estilos.overlayConteudo}>
          <p className={estilos.rotuloBoasVindas}>Bem</p>
          <p className={estilos.rotuloBoasVindas}>vindo(a) ao</p>
          <h1 className={estilos.tituloDestaque}>SkaL4ble!</h1>
        </div>
      </section>

      <section className={estilos.painelFormulario}>
        <div className={estilos.caixaLogin}>
          <h1 className={estilos.tituloLogin}>Login</h1>

          <form className={estilos.formulario} onSubmit={autenticar}>
            <div className="form-group">
              <h3>Email:</h3>
              <div className={estilos.campoComIcone}>
                <Mail className={estilos.iconeEsquerda} size={18} />
                <input
                  type="email"
                  placeholder="email@email.com"
                  className={`input-pill ${estilos.inputComIcone}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <h3>Senha:</h3>
              <div className={estilos.campoComIcone}>
                <Lock className={estilos.iconeEsquerda} size={18} />
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  className={`input-pill ${estilos.inputComIcone} ${estilos.inputSenha}`}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setMostrarSenha((prev) => !prev)}
                  className={estilos.botaoOlho}
                  aria-label="Mostrar ou ocultar senha"
                >
                  {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className={estilos.linhaRecuperarSenha}>
                {/* Confirme se a rota oficial do projeto é /recuperar-senha ou /redefinicao-senha */}
                <Link
                  href="/recuperar-senha"
                  className={estilos.linkRecuperarSenha}
                >
                  Esqueceu sua senha?
                </Link>
              </div>
            </div>

            {erro && (
              <p className={estilos.mensagemErro} role="alert">
                {erro}
              </p>
            )}

            <div className={estilos.acoesLogin}>
              <button
                type="submit"
                className={`big-button ${estilos.botaoEntrar}`}
                disabled={loading}
              >
                Entrar
              </button>
            </div>
          </form>

          <div className={estilos.divisor} role="separator" aria-label="ou">
            ou
          </div>

          <button
            type="button"
            onClick={handleLoginGitHub}
            disabled={carregandoGitHub}
            className={estilos.botaoGitHub}
          >
            {carregandoGitHub ? (
              <span className={estilos.spinner} aria-hidden="true" />
            ) : (
              <IconeGitHub />
            )}
            {carregandoGitHub ? 'Conectando...' : 'Entrar com GitHub'}
          </button>
        </div>
      </section>
    </main>
  );
}
</file>

<file path="src/app/(auth)/redefinicao-senha/page.tsx">
'use client';

import React, { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { KeyRound, Lock, Mail } from 'lucide-react';
import { useSolicitacaoRedefinicao } from '@/src/hooks/redefinir-senha';
import estilos from './redefinir.module.css';

type Etapa = 'solicitar' | 'redefinir';

export default function RecuperarSenhaPage() {
  const [etapa, setEtapa] = useState<Etapa>('solicitar');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [solicitacaoEnviada, setSolicitacaoEnviada] = useState(false);
  const [senhaRedefinida, setSenhaRedefinida] = useState(false);
  const {
    enviando,
    mensagemSucesso,
    mensagemErro,
    limparMensagens,
    solicitar,
    redefinir,
  } = useSolicitacaoRedefinicao();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    limparMensagens();

    if (etapa === 'solicitar') {
      const sucesso = await solicitar({ email: email.trim() });
      setSolicitacaoEnviada(sucesso);
      return;
    }

    const sucesso = await redefinir(email.trim(), {
      token: token.trim(),
      novaSenha,
    });
    setSenhaRedefinida(sucesso);
  };

  const avancarParaToken = () => {
    limparMensagens();
    setEtapa('redefinir');
  };

  const voltarParaEmail = () => {
    limparMensagens();
    setEtapa('solicitar');
    setSolicitacaoEnviada(false);
  };

  return (
    <main>
      <section className={estilos.painelLogo}>
        <div className={estilos.overlayConteudo}>
          <p className={estilos.rotuloBoasVindas}>Bem</p>
          <p className={estilos.rotuloBoasVindas}>vindo(a) ao</p>
          <h1 className={estilos.tituloDestaque}>SkaL4ble!</h1>
        </div>
      </section>

      <section className={estilos.painelFormulario}>
        <div className={estilos.caixaLogin}>
          <h1 className={estilos.tituloLogin}>
            {senhaRedefinida
              ? 'Senha redefinida'
              : etapa === 'solicitar'
                ? 'Redefinir Senha'
                : 'Nova senha'}
          </h1>

          {senhaRedefinida ? (
            <div className={estilos.formulario}>
              <p className={estilos.mensagemSucesso} role="status">
                {mensagemSucesso || 'Sua senha foi redefinida com sucesso.'}
              </p>
              <Link href="/login" className={`big-button ${estilos.botaoEntrar}`}>
                Voltar para o login
              </Link>
            </div>
          ) : (
            <form className={estilos.formulario} onSubmit={handleSubmit}>
              {etapa === 'solicitar' ? (
                <div className="form-group">
                  <h3>Email:</h3>
                  <div className={estilos.campoComIcone}>
                    <Mail className={estilos.iconeEsquerda} size={18} />
                    <input
                      type="email"
                      placeholder="Insira seu e-mail de redefinição"
                      className={`input-pill ${estilos.inputComIcone}`}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>
              ) : (
                <>
                  <p className={estilos.textoAjuda}>
                    Insira o token enviado para <strong>{email}</strong> e escolha uma nova senha.
                  </p>

                  <div className="form-group">
                    <h3>Token:</h3>
                    <div className={estilos.campoComIcone}>
                      <KeyRound className={estilos.iconeEsquerda} size={18} />
                      <input
                        type="text"
                        placeholder="Cole o token recebido por e-mail"
                        className={`input-pill ${estilos.inputComIcone}`}
                        value={token}
                        onChange={(event) => setToken(event.target.value)}
                        autoComplete="one-time-code"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <h3>Nova senha:</h3>
                    <div className={estilos.campoComIcone}>
                      <Lock className={estilos.iconeEsquerda} size={18} />
                      <input
                        type="password"
                        placeholder="Digite sua nova senha"
                        className={`input-pill ${estilos.inputComIcone}`}
                        value={novaSenha}
                        onChange={(event) => setNovaSenha(event.target.value)}
                        autoComplete="new-password"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {mensagemSucesso && (
                <p className={estilos.mensagemSucesso} role="status">
                  {mensagemSucesso}
                </p>
              )}
              {mensagemErro && (
                <p className={estilos.mensagemErro} role="alert">
                  {mensagemErro}
                </p>
              )}

              <div className={estilos.acoesLogin}>
                {etapa === 'solicitar' ? (
                  solicitacaoEnviada ? (
                    <button
                      type="button"
                      className={`big-button ${estilos.botaoEntrar}`}
                      onClick={avancarParaToken}
                    >
                      Já tenho o token
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className={`big-button ${estilos.botaoEntrar}`}
                      disabled={enviando}
                    >
                      {enviando ? 'Enviando...' : 'Enviar'}
                    </button>
                  )
                ) : (
                  <>
                    <button
                      type="submit"
                      className={`big-button ${estilos.botaoEntrar}`}
                      disabled={enviando}
                    >
                      {enviando ? 'Redefinindo...' : 'Redefinir senha'}
                    </button>
                    <button
                      type="button"
                      className={estilos.botaoSecundario}
                      onClick={voltarParaEmail}
                    >
                      Voltar e alterar e-mail
                    </button>
                  </>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
</file>

<file path="src/app/(auth)/redefinicao-senha/redefinir.module.css">
/* ======================== */
/*   Painel Esquerdo (Logo) */
/* ======================== */

.painelLogo {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  flex: 1;
  padding: 2.5rem;
  z-index: 0;
  background:
    linear-gradient(135deg, rgba(57, 12, 136, 0.86), rgba(113, 14, 200, 0.72)),
    url('/svg/LogoBranca.svg') right center / 113% no-repeat;
  background-color: var(--roxo-escuro2);
}

.overlayConteudo {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  text-align: left;
  gap: 0.35rem;
  width: fit-content;
  max-width: 100%;
  color: var(--branco);
}

.rotuloBoasVindas,
.tituloDestaque {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.08;
  color: var(--branco);
  margin: 0;
  padding: 0;
  white-space: nowrap;
  text-shadow: 2px 3px 0px rgba(17, 14, 0, 0.55);
}

.rotuloBoasVindas {
  font-size: clamp(2.5rem, 4.2vw, 4.5rem);
}

.tituloDestaque {
  font-size: clamp(3.2rem, 5.5vw, 6rem);
  margin-top: 0.75rem;
  animation: brilhoRoxoLeve 3.5s ease-in-out infinite alternate;
}

@keyframes brilhoRoxoLeve {
  from {
    text-shadow:
      2px 3px 0px rgba(17, 14, 0, 0.55),
      0 0 14px rgba(188, 177, 248, 0.3);
  }
  to {
    text-shadow:
      2px 3px 0px rgba(17, 14, 0, 0.55),
      0 0 26px rgba(188, 177, 248, 0.6);
  }
}

/* =========================== */
/*   Painel Direito (Formulário) */
/* =========================== */

.painelFormulario {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.caixaLogin {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 24rem;
}

.tituloLogin {
  font-size: 3.75rem;
  text-align: center;
  margin: 0 0 2.25rem 0;
}

.formulario {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  width: 100%;
}

.campoComIcone {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.iconeEsquerda {
  position: absolute;
  left: 1.1rem;
  color: var(--preto);
  pointer-events: none;
}

.inputComIcone {
  width: 100%;
  height: 2.85rem;
  padding-left: 2.85rem;
  padding-right: 1rem;
  background-color: var(--branco);
  color: var(--preto);
  border: none;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.95rem;
  outline: none;
  transition: box-shadow 0.2s ease;
}

.inputComIcone:focus {
  box-shadow: var(--sombra), 0 0 0 2px var(--roxo-escuro1);
}

.inputComIcone::placeholder {
  color: rgba(17, 14, 0, 0.45);
}

.acoesLogin {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
  margin-top: 1.25rem;
}

.botaoEntrar {
  width: 68%;
  min-width: 13rem;
  padding: 0.6rem 1.5rem;
}

.mensagemSucesso,
.mensagemErro {
  width: 100%;
  margin: 0;
  text-align: center;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
}

.mensagemSucesso {
  color: var(--roxo-escuro1);
}

.mensagemErro {
  color: var(--vermelho);
}

.textoAjuda {
  width: 100%;
  margin: 0;
  text-align: center;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  line-height: 1.45;
}

.textoAjuda strong {
  overflow-wrap: anywhere;
}

.botaoSecundario {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.45rem 0.8rem;
  color: var(--roxo-escuro1);
  background-color: transparent;
  border: 1px solid var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  box-shadow: none;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
}

.botaoSecundario:hover {
  color: var(--branco);
  background-color: var(--roxo-escuro1);
}

.botaoEntrar:disabled {
  opacity: 0.65;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .painelLogo {
    flex: 0.7;
    padding: 1.5rem;
  }

  .tituloLogin {
    font-size: 2.75rem;
    margin-bottom: 1.5rem;
  }
}
</file>

<file path="src/app/(auth)/authGuard.tsx">
"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const { token, loading } = useAuth();

  useEffect(() => {
    if (!loading && !token) {
      router.replace("/Login");
    }
  }, [loading, token, router]);

  if (loading || !token) {
    return null;
  }

  return <>{children}</>;
}
</file>

<file path="src/app/(sistema)/(funcionarios)/DetalhesFuncionario/[id]/detalhes-funcionarios.module.css">
.conteudoPagina {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  padding-bottom: 1.25rem;
}

.barraAcoesTopo {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 0.85rem;
}

.botaoAcaoPrincipal {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 1.65rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  border: none;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1.12rem;
  font-weight: 700;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.botaoAcaoPrincipal:hover {
  background-color: var(--roxo-escuro2);
}

.botaoAcaoPrincipal:active {
  background-color: var(--preto);
}

.botaoCompacto {
  padding: 0.45rem 1.05rem;
  font-size: 0.95rem;
  gap: 0.5rem;
}

/* ========================================= */
/* Dropdown de Período                       */
/* ========================================= */
.filterWrapper {
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: flex-end;
}

.filterBadge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  background-color: var(--branco);
  color: var(--roxo-escuro1);
  font-size: 0.78rem;
  font-weight: 700;
  line-height: 1.1;
}

.filterChevron {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.filterChevron.open {
  transform: rotate(180deg);
}

.dropdownMenu {
  position: absolute;
  top: calc(100% + 0.4rem);
  right: 0;
  min-width: 220px;
  padding: 0.4rem;
  border-radius: var(--borda-menor);
  background-color: var(--branco);
  border: 1.5px solid rgba(57, 12, 136, 0.25);
  box-shadow: var(--sombra);
  z-index: 30;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.dropdownItem {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  padding: 0.55rem 0.75rem;
  border: none;
  border-radius: 8px;
  background: transparent;
  color: var(--preto);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.92rem;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.dropdownItem:hover {
  background-color: rgba(57, 12, 136, 0.1);
  color: var(--roxo-escuro1);
}

.dropdownItemAtivo {
  background-color: rgba(57, 12, 136, 0.15);
  color: var(--roxo-escuro1);
}

/* ========================================= */
/* Grade Principal (~65% Esquerda / ~35% Dir) */
/* ========================================= */
.gradePrincipal {
  display: grid;
  grid-template-columns: minmax(0, 1.85fr) minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
  width: 100%;
  flex: 1;
  min-height: 0;
}

.colunaEsquerda {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
}

.sectionCard {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  padding: 1.5rem 1.75rem;
  background-color: rgba(255, 253, 244, 0.52);
  border: 1px solid rgba(188, 177, 248, 0.85);
  border-radius: 14px;
  box-shadow: var(--sombra-suave);
  box-sizing: border-box;
}

.sectionCardFull {
  height: 100%;
}

.sectionHeader {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.7rem;
  padding-bottom: 0.6rem;
  border-bottom: 1.5px solid rgba(188, 177, 248, 0.8);
}

.sectionHeaderComAcao {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  padding-bottom: 0.6rem;
  border-bottom: 1.5px solid rgba(188, 177, 248, 0.8);
}

.sectionHeaderTitulo {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.7rem;
}

.sectionHeader h2,
.sectionHeaderComAcao h2 {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.15;
  color: var(--roxo-escuro1);
}

.sectionIcon {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

/* ========================================= */
/* Perfil e Informações Gerais               */
/* ========================================= */
.topoPerfil {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1.25rem;
  width: 100%;
}

.containerFoto {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-shrink: 0;
}

.fotoFuncionario {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--roxo-escuro1);
  background-color: var(--roxo-claro3);
  display: block;
}

.blocoNome {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  flex: 1;
  min-width: 0;
}

.gridCampos {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;
}

.infoBlock {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  width: 100%;
  min-width: 0;
}

.itemLabel {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--roxo-escuro2);
  margin: 0;
}

.infoItem {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.85rem;
  width: 100%;
  min-height: 3.1rem;
  padding: 0.85rem 1.15rem;
  background-color: var(--branco);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--preto);
  min-width: 0;
  box-sizing: border-box;
  user-select: none;
}

.infoIcon {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

.valorCampo {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ========================================= */
/* Gráfico de Desempenho (Coluna Direita)    */
/* ========================================= */
.desempenhoContainer {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  gap: 1.25rem;
  width: 100%;
  height: 100%;
  min-width: 0;
  padding: 1.5rem 1.6rem;
  box-sizing: border-box;
}

.areaInterna {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  gap: 1rem;
  width: 100%;
  min-height: 320px;
  padding: 1.15rem;
  background-color: rgba(255, 253, 244, 0.85);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
  box-sizing: border-box;
}

.textoVazio {
  margin: 0;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1rem;
  color: var(--preto);
}

.palcoBarrasA {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: space-around;
  gap: 1rem;
  flex: 1;
  width: 100%;
  min-height: 160px;
}

.colunaBarraA {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  flex: 1;
  height: 100%;
  min-width: 0;
  gap: 0.35rem;
}

.valorBarra {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
  line-height: 1;
}

.trilhoBarraA {
  position: relative;
  width: 36px;
  flex: 1;
  min-height: 48px;
  max-height: 150px;
  background-color: rgba(57, 12, 136, 0.12);
  border-radius: 8px;
  overflow: hidden;
}

.preenchimentoBarra {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  border-radius: 8px 8px 0 0;
  transition: height 0.4s ease;
}

.rotuloCurtoA {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--preto);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.legendaGradeA {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  width: 100%;
}

.itemLegenda {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  background-color: var(--branco);
  padding: 0.55rem 0.75rem;
  border-radius: var(--borda-menor);
  border: 1px solid rgba(57, 12, 136, 0.15);
  min-width: 0;
}

.bolinhaCor {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  flex-shrink: 0;
}

.itemLegenda p {
  margin: 0;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--preto);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.periodoInfo {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.85rem;
  color: rgba(17, 14, 0, 0.78);
}

/* ========================================= */
/* Modal de Issues (SonarQube - Funcionário)  */
/* ========================================= */
.modalBackdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: rgba(17, 14, 0, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.modalCard {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: min(44rem, 100%);
  max-height: 85vh;
  overflow-y: auto;
  padding: 1.65rem 1.85rem;
  background-color: var(--branco);
  border: 1.5px solid var(--roxo-escuro1);
  border-radius: 16px;
  box-shadow: var(--sombra);
}

.modalHeader {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.7rem;
  border-bottom: 1.5px solid rgba(188, 177, 248, 0.85);
}

.modalTitleGroup {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.modalHeader h2 {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.modalCloseBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  padding: 0;
  background-color: var(--roxo-claro3);
  color: var(--preto);
  border: 1px solid rgba(57, 12, 136, 0.25);
  border-radius: var(--borda-menor);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}

.modalCloseBtn:hover {
  background-color: var(--roxo-claro2);
}

.modalBody {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
}

.sonarPlaceholderBanner {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.15rem;
  background-color: rgba(188, 177, 248, 0.25);
  border: 1px dashed var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--preto);
}

.sonarResumoGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
  width: 100%;
}

.sonarResumoCard {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.9rem 1rem;
  background-color: rgba(255, 253, 244, 0.85);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
}

.sonarResumoValor {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.issuesLista {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
}

.sonarIssueCard {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.9rem 1.15rem;
  background-color: rgba(255, 253, 244, 0.85);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
}

.sonarIssueTop {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.issueTitulo {
  font-family: var(--font-sansation), system-ui, sans-serif;
  color: var(--preto);
  font-size: 1.02rem;
  font-weight: 700;
}

.sonarBadge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.65rem;
  background-color: var(--roxo-claro3);
  border: 1px solid rgba(57, 12, 136, 0.25);
  border-radius: 999px;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

.sonarSubinfo {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--preto);
  opacity: 0.85;
}

.modalFooter {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding-top: 0.35rem;
}

.modalOkBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.6rem 1.5rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1rem;
  font-weight: 700;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  cursor: pointer;
}

.modalOkBtn:hover {
  background-color: var(--roxo-escuro2);
}

@media (max-width: 1024px) {
  .gradePrincipal {
    grid-template-columns: 1fr;
  }

  .sectionCardFull,
  .desempenhoContainer {
    height: auto;
  }
}

@media (max-width: 640px) {
  .gridCampos,
  .sonarResumoGrid {
    grid-template-columns: 1fr;
  }

  .topoPerfil {
    flex-direction: column;
    align-items: flex-start;
  }

  .sectionCard,
  .desempenhoContainer,
  .modalCard {
    padding: 1.15rem;
  }

  .sectionHeader h2,
  .sectionHeaderComAcao h2,
  .modalHeader h2 {
    font-size: 1.35rem;
  }

  .infoItem {
    font-size: 1rem;
  }
}
</file>

<file path="src/app/(sistema)/(funcionarios)/DetalhesFuncionario/[id]/page.tsx">
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  Briefcase,
  Bug,
  Calendar,
  Check,
  Code2,
  Layers,
  Mail,
  Pencil,
  Route,
  ShieldAlert,
  User,
  X,
} from "lucide-react";

import estilos from "./detalhes-funcionarios.module.css";

import { Usuario } from "@/src/@types/usuario";
import { Metricas } from "@/src/@types/metricas";

import { useParams } from "next/navigation";

import { UsuarioService } from "@/src/services/api/usuarioService";
import { MetricasService } from "@/src/services/api/metricasService";
import { cargoService } from "@/src/services/api/cargoService";
import { AtuacaoService } from "@/src/services/api/atuacaoService";

type PeriodoKey = "30d" | "90d" | "12m";

interface MetricaDesempenho {
  nome: string;
  valor: number;
  cor: string;
}

interface PerfilInfo {
  nome: string;
  emailGithub: string;
  nomeGithub: string;
  email: string;
}

interface InfoGeral {
  cargo: string;
  especialidade: string;
  tempoEmpresa: string;
  aptidao: string;
}

interface IssueFuncionarioSonarPlaceholder {
  id: string;
  severidade: string;
  tipo: string;
  mensagem: string;
  origem: string;
}

function formatarTempoEmpresa(dataAdmissao?: string): string {
  if (!dataAdmissao) return "";

  const data = new Date(dataAdmissao);

  if (isNaN(data.getTime())) return "";

  return `Na L4 desde ${data.toLocaleDateString("pt-BR")}`;
}

function normalizarNota(valor?: number | null): number {
  if (valor == null || isNaN(valor)) return 0;

  return Math.min(100, Math.max(0, Math.round(valor)));
}

function formatarPeriodoMetricas(
  inicio?: Date | string,
  fim?: Date | string
): string {
  if (!inicio || !fim) return "";

  const i = new Date(inicio);
  const f = new Date(fim);

  if (isNaN(i.getTime()) || isNaN(f.getTime())) return "";

  return `${i.toLocaleDateString("pt-BR")} a ${f.toLocaleDateString("pt-BR")}`;
}

function usuarioParaInfo(
  usuario: Usuario,
  nomeCargo?: string | null,
  nomeAtuacao?: string | null
): {
  perfil: PerfilInfo;
  infoGeral: InfoGeral;
} {
  return {
    perfil: {
      nome: usuario.nomeUsuario ?? "",
      emailGithub: usuario.emailsGit?.join(", ") ?? "",
      nomeGithub: "",
      email: usuario.emailPessoal ?? "",
    },

    infoGeral: {
      cargo: nomeCargo ?? usuario.cargo ?? "",
      especialidade: nomeAtuacao ?? usuario.atuacao ?? "",
      tempoEmpresa: formatarTempoEmpresa(usuario.dataAdmissao),
      aptidao: "",
    },
  };
}

const PERIODOS: { value: PeriodoKey; label: string }[] = [
  { value: "30d", label: "Últimos 30 dias" },
  { value: "90d", label: "Últimos 90 dias" },
  { value: "12m", label: "Últimos 12 meses" },
];

// TODO: Substituir por dados vindos da integração com o SonarQube para o funcionário
const SONARQUBE_ISSUES_FUNCIONARIO_PLACEHOLDER: IssueFuncionarioSonarPlaceholder[] =
  [
    {
      id: "SQ-FUNC-1",
      severidade: "Major",
      tipo: "Code Smell",
      mensagem:
        "Placeholder de issue do SonarQube vinculada ao autor — integração será conectada futuramente.",
      origem: "Repositorio/src/exemplo/servico.ts",
    },
    {
      id: "SQ-FUNC-2",
      severidade: "Minor",
      tipo: "Maintainability",
      mensagem:
        "Exemplo de issue individual do funcionário aguardando sincronização com o SonarQube.",
      origem: "Repositorio/src/exemplo/modulo.py",
    },
  ];

export default function DetalhesFuncionariosPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [usuario, setUsuario] = useState<Usuario>();
  const [metricas, setMetricas] = useState<Metricas | null>(null);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const [perfilInfo, setPerfilInfo] = useState<PerfilInfo>({
    nome: "",
    emailGithub: "",
    nomeGithub: "",
    email: "",
  });

  const [infoGeral, setInfoGeral] = useState<InfoGeral>({
    cargo: "",
    especialidade: "",
    tempoEmpresa: "",
    aptidao: "",
  });

  const [periodoSelecionado, setPeriodoSelecionado] =
    useState<PeriodoKey>("30d");

  const [isPeriodoOpen, setIsPeriodoOpen] = useState(false);
  const [modalIssuesAberto, setModalIssuesAberto] = useState(false);

  const periodoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!id) {
      setErro("ID do funcionário não informado na URL.");
      setCarregando(false);
      return;
    }

    let cancelado = false;

    async function carregar() {
      try {
        setCarregando(true);
        setErro(null);

        const [respUsuario, respMetricas] = await Promise.allSettled([
          UsuarioService.ObterUsuarioPorId(String(id)),
          MetricasService.ObterMetricaPorId(String(id)),
        ]);

        if (cancelado) return;

        if (respUsuario.status === "rejected") {
          throw respUsuario.reason;
        }

        const usuarioCarregado = respUsuario.value;

        const [respCargo, respAtuacao] = await Promise.allSettled([
          usuarioCarregado.cargoId
            ? cargoService.ObterCargoPorId(usuarioCarregado.cargoId)
            : Promise.resolve(null),

          usuarioCarregado.atuacaoId
            ? AtuacaoService.ObterAtuacaoPorId(usuarioCarregado.atuacaoId)
            : Promise.resolve(null),
        ]);

        if (cancelado) return;

        const cargoNome =
          respCargo.status === "fulfilled"
            ? respCargo.value?.nomeCargo ?? null
            : null;

        const atuacaoNome =
          respAtuacao.status === "fulfilled"
            ? respAtuacao.value?.nomeAtuacao ?? null
            : null;

        const { perfil, infoGeral: dadosGerais } = usuarioParaInfo(
          usuarioCarregado,
          cargoNome,
          atuacaoNome
        );

        setUsuario(usuarioCarregado);
        setPerfilInfo(perfil);
        setInfoGeral(dadosGerais);

        setMetricas(
          respMetricas.status === "fulfilled"
            ? respMetricas.value
            : null
        );
      } catch (error: unknown) {
        if (!cancelado) {
          const mensagem =
            error instanceof Error
              ? error.message
              : "Erro ao carregar funcionário.";

          setErro(mensagem);
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregar();

    return () => {
      cancelado = true;
    };
  }, [id]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        periodoRef.current &&
        !periodoRef.current.contains(target)
      ) {
        setIsPeriodoOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!modalIssuesAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalIssuesAberto(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalIssuesAberto]);

  const metricasDesempenho: MetricaDesempenho[] = metricas
    ? [
        {
          nome: "Qualidade",
          valor: normalizarNota(metricas.qualidadeSonar),
          cor: "var(--roxo-claro1)",
        },
        {
          nome: "Quantidade",
          valor: normalizarNota(metricas.notaQuantidade),
          cor: "var(--verde)",
        },
        {
          nome: "Velocidade",
          valor: normalizarNota(metricas.notaVelocidade),
          cor: "var(--roxo-escuro2)",
        },
      ]
    : [];

  const periodoMetricas = formatarPeriodoMetricas(
    metricas?.periodoInicio,
    metricas?.periodoFim
  );

  const activePeriodoCount =
    periodoSelecionado !== "30d" ? 1 : 0;

  const camposPerfil = [
    {
      id: "email-github",
      rotulo: "Email do GitHub",
      valor: perfilInfo.emailGithub,
      icone: Mail,
    },
    {
      id: "nome-github",
      rotulo: "Nome do GitHub",
      valor: perfilInfo.nomeGithub,
      icone: Code2,
    },
    {
      id: "email",
      rotulo: "Email",
      valor: perfilInfo.email,
      icone: Mail,
    },
  ];

  const camposGerais = [
    {
      id: "cargo",
      rotulo: "Cargo",
      valor: infoGeral.cargo,
      icone: Briefcase,
    },
    {
      id: "especialidade",
      rotulo: "Especialidade",
      valor: infoGeral.especialidade,
      icone: Layers,
    },
    {
      id: "tempo-empresa",
      rotulo: "Tempo de Empresa",
      valor: infoGeral.tempoEmpresa,
      icone: Calendar,
    },
    {
      id: "aptidao",
      rotulo: "Aptidão",
      valor: infoGeral.aptidao,
      icone: Code2,
    },
  ];

  if (carregando) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <div className="py-4" role="status" aria-live="polite">
          <p className="api-status-text api-status-loading api-status-dots">
            Carregando funcionário
          </p>
        </div>
      </section>
    );
  }

  if (erro) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <div className="py-4" role="alert">
          <p className="api-status-text">{erro}</p>
        </div>
      </section>
    );
  }

  if (!usuario) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <div className="py-4">
          <p className="api-status-text">Funcionário não encontrado.</p>
        </div>
      </section>
    );
  }

  const nomeExibicao = perfilInfo.nome || "Funcionário";

  return (
    <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
      <header className="header-projetos">
        <h1>
          {perfilInfo.nome
            ? `Detalhes de ${perfilInfo.nome}`
            : "Detalhes do Funcionário"}
        </h1>
      </header>

      <div className={`projetos-controls ${estilos.barraAcoesTopo}`}>
        <button
          type="button"
          className={estilos.botaoAcaoPrincipal}
          onClick={() => {}}
        >
          <Pencil size={20} strokeWidth={2.2} aria-hidden="true" />
          <span>Editar</span>
        </button>

        <button
          type="button"
          className={estilos.botaoAcaoPrincipal}
          onClick={() => {}}
        >
          <Route size={20} strokeWidth={2.2} aria-hidden="true" />
          <span>Trilha de Aptidão</span>
        </button>

        <button
          type="button"
          className={estilos.botaoAcaoPrincipal}
          onClick={() => setModalIssuesAberto(true)}
        >
          <Bug size={20} strokeWidth={2.2} aria-hidden="true" />
          <span>Exibir Issues</span>
        </button>
      </div>

      {/* GRADE PRINCIPAL: ~65% Perfil e Informações Gerais | ~35% Gráfico de Desempenho */}
      <div className={estilos.gradePrincipal}>
        <div className={estilos.colunaEsquerda}>
          <section className={`${estilos.sectionCard} ${estilos.sectionCardFull}`}>
            <div className={estilos.sectionHeader}>
              <User
                size={24}
                strokeWidth={2.2}
                className={estilos.sectionIcon}
              />
              <h2>Perfil e Informações Gerais</h2>
            </div>

            <div className={estilos.topoPerfil}>
              <div className={estilos.containerFoto}>
                <img
                  src={
                    usuario.imagem ||
                    "/icon/IShouldFuncionario.SVG"
                  }
                  alt="Foto do Funcionário"
                  className={estilos.fotoFuncionario}
                />
              </div>

              <div className={estilos.blocoNome}>
                <span className={estilos.itemLabel}>Nome</span>
                <div className={estilos.infoItem}>
                  <span className={estilos.valorCampo}>
                    {perfilInfo.nome || "N/A"}
                  </span>
                </div>
              </div>
            </div>

            <div className={estilos.gridCampos}>
              {camposPerfil.map((item) => {
                const Icone = item.icone;

                return (
                  <div key={item.id} className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>{item.rotulo}</span>
                    <div className={estilos.infoItem}>
                      <Icone
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <span className={estilos.valorCampo}>
                        {item.valor || ""}
                      </span>
                    </div>
                  </div>
                );
              })}

              {camposGerais.map((item) => {
                const Icone = item.icone;

                return (
                  <div key={item.id} className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>{item.rotulo}</span>
                    <div className={estilos.infoItem}>
                      <Icone
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <span className={estilos.valorCampo}>
                        {item.valor || ""}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* COLUNA DIREITA: GRÁFICO DE DESEMPENHO */}
        <section className={`container-25op ${estilos.desempenhoContainer}`}>
          <div className={estilos.sectionHeaderComAcao}>
            <div className={estilos.sectionHeaderTitulo}>
              <Activity
                size={24}
                strokeWidth={2.2}
                className={estilos.sectionIcon}
              />
              <h2>Gráfico de Desempenho</h2>
            </div>

            <div
              ref={periodoRef}
              className={`${estilos.filterWrapper} filter-wrapper`}
            >
              <button
                type="button"
                className={`${estilos.botaoAcaoPrincipal} ${estilos.botaoCompacto}`}
                onClick={() => setIsPeriodoOpen((prev) => !prev)}
                aria-expanded={isPeriodoOpen}
                aria-controls="menu-periodo-funcionario"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="7" y1="12" x2="17" y2="12" />
                  <line x1="10" y1="18" x2="14" y2="18" />
                </svg>

                <span>Período</span>

                {activePeriodoCount > 0 && (
                  <span className={estilos.filterBadge}>
                    {periodoSelecionado}
                  </span>
                )}

                <img
                  src="/icon/IDown.svg"
                  alt=""
                  className={`${estilos.filterChevron} ${
                    isPeriodoOpen ? estilos.open : ""
                  }`}
                />
              </button>

              {isPeriodoOpen && (
                <div
                  id="menu-periodo-funcionario"
                  className={estilos.dropdownMenu}
                >
                  {PERIODOS.map((opcao) => {
                    const selecionado =
                      opcao.value === periodoSelecionado;

                    return (
                      <button
                        key={opcao.value}
                        type="button"
                        className={`${estilos.dropdownItem} ${
                          selecionado
                            ? estilos.dropdownItemAtivo
                            : ""
                        }`}
                        onClick={() => {
                          setPeriodoSelecionado(opcao.value);
                          setIsPeriodoOpen(false);
                        }}
                      >
                        <span>{opcao.label}</span>

                        {selecionado && <Check size={15} />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className={estilos.areaInterna}>
            {metricasDesempenho.length === 0 ? (
              <p className={estilos.textoVazio}>
                Sem métricas disponíveis para este funcionário.
              </p>
            ) : (
              <>
                <div className={estilos.palcoBarrasA}>
                  {metricasDesempenho.map((item) => (
                    <div
                      key={item.nome}
                      className={estilos.colunaBarraA}
                    >
                      <span className={estilos.valorBarra}>
                        {item.valor}%
                      </span>

                      <div className={estilos.trilhoBarraA}>
                        <div
                          className={estilos.preenchimentoBarra}
                          style={{
                            height: `${item.valor}%`,
                            background: item.cor,
                          }}
                        />
                      </div>

                      <span className={estilos.rotuloCurtoA}>
                        {item.nome}
                      </span>
                    </div>
                  ))}
                </div>

                <div className={estilos.legendaGradeA}>
                  {metricasDesempenho.map((item) => (
                    <div
                      key={item.nome}
                      className={estilos.itemLegenda}
                    >
                      <span
                        className={estilos.bolinhaCor}
                        style={{
                          backgroundColor: item.cor,
                        }}
                      />

                      <p>
                        {item.nome} ({item.valor}%)
                      </p>
                    </div>
                  ))}
                </div>

                {periodoMetricas && (
                  <small className={estilos.periodoInfo}>
                    Período das métricas: {periodoMetricas}
                  </small>
                )}
              </>
            )}
          </div>
        </section>
      </div>

      {modalIssuesAberto && (
        <div
          className={estilos.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-issues-funcionario-titulo"
          onClick={() => setModalIssuesAberto(false)}
        >
          <div
            className={estilos.modalCard}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={estilos.modalHeader}>
              <div className={estilos.modalTitleGroup}>
                <Bug
                  size={22}
                  strokeWidth={2.2}
                  className={estilos.sectionIcon}
                />
                <h2 id="modal-issues-funcionario-titulo">
                  Issues do Funcionário (SonarQube)
                </h2>
              </div>

              <button
                type="button"
                aria-label="Fechar modal de issues"
                onClick={() => setModalIssuesAberto(false)}
                className={estilos.modalCloseBtn}
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>

            <div className={estilos.modalBody}>
              <div className={estilos.sonarPlaceholderBanner}>
                <ShieldAlert
                  size={22}
                  strokeWidth={2.2}
                  className={estilos.infoIcon}
                />
                <span>
                  Integração com o SonarQube pendente — exibindo estrutura placeholder para {nomeExibicao}.
                </span>
              </div>

              <div className={estilos.sonarResumoGrid}>
                <div className={estilos.sonarResumoCard}>
                  <span className={estilos.itemLabel}>Bugs</span>
                  <span className={estilos.sonarResumoValor}>--</span>
                </div>

                <div className={estilos.sonarResumoCard}>
                  <span className={estilos.itemLabel}>Vulnerabilidades</span>
                  <span className={estilos.sonarResumoValor}>--</span>
                </div>

                <div className={estilos.sonarResumoCard}>
                  <span className={estilos.itemLabel}>Code Smells</span>
                  <span className={estilos.sonarResumoValor}>--</span>
                </div>
              </div>

              <div className={estilos.issuesLista}>
                {SONARQUBE_ISSUES_FUNCIONARIO_PLACEHOLDER.map((issue) => (
                  <div key={issue.id} className={estilos.sonarIssueCard}>
                    <div className={estilos.sonarIssueTop}>
                      <span className={estilos.issueTitulo}>
                        {issue.mensagem}
                      </span>
                      <span className={estilos.sonarBadge}>
                        {issue.severidade} • {issue.tipo}
                      </span>
                    </div>
                    <span className={estilos.sonarSubinfo}>
                      Origem: {issue.origem}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className={estilos.modalFooter}>
              <button
                type="button"
                onClick={() => setModalIssuesAberto(false)}
                className={estilos.modalOkBtn}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
</file>

<file path="src/app/(sistema)/(funcionarios)/ListaFuncionarios/page.tsx">
"use client";

import { useState, useEffect, useMemo } from "react";

import { ListaF } from "@/src/components/ui/(listas)/lista-funcionarios/lista";

import { Usuario } from "@/src/@types/usuario";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";

import FilterMenu, {
    FilterField,
} from "@/src/components/ui/filter/FilterMenu";

import { UsuarioService } from '@/src/services/api/usuarioService';
import { cargoService } from "@/src/services/api/cargoService";
import { atuacaoService } from "@/src/services/api/atuacaoService";

// Extensão dos dados utilizados na listagem
type UsuarioItem = Usuario & {
    id?: string;
    name?: string;
    github?: string;
    role?: string;
    affinity?: string;
    avatarUrl?: string;
    canTeach?: boolean;
};

// Normaliza textos para comparação
const normalizeText = (text?: string | null) =>
    (text ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

// Converte valores para boolean
const normalizeBoolean = (value: unknown): boolean => {
    if (typeof value === "boolean") return value;

    if (typeof value === "number") return value !== 0;

    const normalized = normalizeText(String(value ?? ""));

    return ["true", "1", "sim", "yes"].includes(normalized);
};

// Filtros iniciais
const INITIAL_FILTERS = {
    atuacao: "",
    cargo: "",
    canTeach: "",
};

export default function ListagemFuncionarios() {

    // Funcionários
    const [members, setMembers] = useState<UsuarioItem[]>([]);

    // Dados para os filtros
    const [cargos, setCargos] = useState<cargo[]>([]);
    const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

    // Carregamento
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingFilters, setIsLoadingFilters] = useState(true);

    // Pesquisa e filtros
    const [searchQuery, setSearchQuery] = useState("");
    const [filters, setFilters] = useState(INITIAL_FILTERS);

    // Funcionário selecionado
    const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

    // ==========================================
    // CARREGAR FUNCIONÁRIOS
    // ==========================================

    useEffect(() => {
        let ativo = true;

        async function fetchMembers() {
            try {
                setIsLoading(true);

                const response = await UsuarioService.ListarUsuarios({
                    nome: "",
                    nomeGithub: "",
                    cargo: "",
                });

                console.log("Resposta da API de usuários:", response);

                const formattedMembers: UsuarioItem[] = response.map(
                    (item: any) => {

                        const nomeCargo =
                            typeof item.cargo === "string"
                                ? item.cargo
                                : item.cargo?.nomeCargo ?? "Não definido";

                        const nomeAtuacao =
                            typeof item.atuacao === "string"
                                ? item.atuacao
                                : item.atuacao?.nomeAtuacao ?? "Não definido";

                        const nomeUsuario =
                            item.nomeUsuario ?? item.nome ?? "Sem nome";

                        const aptoEnsinar = normalizeBoolean(
                            item.aptoEnsinar ?? item.aptoAEnsinar
                        );

                        return {
                            ...item,

                            usuarioId: String(
                                item.usuarioId ?? item.id ?? ""
                            ),

                            nomeUsuario,

                            cargo: nomeCargo,

                            atuacao: nomeAtuacao,

                            id: String(
                                item.id ?? item.usuarioId ?? ""
                            ),

                            name: nomeUsuario,

                            github: item.nomeGithub ?? "",

                            role: nomeCargo,

                            affinity: nomeAtuacao,

                            avatarUrl:
                                item.fotoPerfil ??
                                item.imagem ??
                                "/avatars/kayo.png",

                            canTeach: aptoEnsinar,
                        };
                    }
                );

                if (ativo) {
                    setMembers(formattedMembers);
                }

            } catch (error) {
                console.error(
                    "Erro ao carregar funcionários:",
                    error
                );
            } finally {
                if (ativo) {
                    setIsLoading(false);
                }
            }
        }

        fetchMembers();

        return () => {
            ativo = false;
        };
    }, []);

    // ==========================================
    // CARREGAR CARGOS E ATUAÇÕES
    // ==========================================

    useEffect(() => {
        let ativo = true;

        async function fetchFilters() {
            try {
                setIsLoadingFilters(true);

                const [listaCargos, listaAtuacoes] = await Promise.all([
                    cargoService.ListarCargo(),
                    atuacaoService.ListarAtuacao(),
                ]);

                console.log("Cargos recebidos:", listaCargos);
                console.log("Atuações recebidas:", listaAtuacoes);

                if (ativo) {
                    setCargos(listaCargos);
                    setAtuacoes(listaAtuacoes);
                }

            } catch (error) {
                console.error(
                    "Erro ao carregar cargos e atuações:",
                    error
                );
            } finally {
                if (ativo) {
                    setIsLoadingFilters(false);
                }
            }
        }

        fetchFilters();

        return () => {
            ativo = false;
        };
    }, []);

    // ==========================================
    // CAMPOS DINÂMICOS DO FILTERMENU
    // ==========================================

    const EMPLOYEE_FILTER_FIELDS: FilterField[] = useMemo(() => [
        {
            key: "atuacao",
            label: "Atuação",
            placeholder: "Todas as atuações",
            options: atuacoes.map((item) => ({
                value: normalizeText(item.nomeAtuacao),
                label: item.nomeAtuacao,
            })),
        },
        {
            key: "cargo",
            label: "Cargo",
            placeholder: "Todos os cargos",
            options: cargos.map((item) => ({
                value: normalizeText(item.nomeCargo),
                label: item.nomeCargo,
            })),
        },
        {
            key: "canTeach",
            label: "Apto a Ensinar",
            placeholder: "Todos",
            options: [
                { value: "sim", label: "Sim" },
                { value: "nao", label: "Não" },
            ],
        },
    ], [atuacoes, cargos]);

    // ==========================================
    // ALTERAR FILTROS
    // ==========================================

    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value === "nenhum" ? "" : value,
        }));
    };

    // ==========================================
    // LIMPAR FILTROS
    // ==========================================

    const handleClearFilters = () => {
        setFilters(INITIAL_FILTERS);
    };

    // ==========================================
    // FILTRAR FUNCIONÁRIOS
    // ==========================================

    const filteredMembers = useMemo(() => {
        const normalizedSearch = normalizeText(searchQuery);

        return members.filter((member) => {

            // Pesquisa geral
            if (normalizedSearch) {

                const matchesName = normalizeText(
                    member.nomeUsuario
                ).includes(normalizedSearch);

                const matchesGithub = normalizeText(
                    member.github ?? ""
                ).includes(normalizedSearch);

                const matchesEmail = normalizeText(
                    member.emailPessoal ?? ""
                ).includes(normalizedSearch);

                const matchesCargo = normalizeText(
                    member.cargo ?? ""
                ).includes(normalizedSearch);

                const matchesAtuacao = normalizeText(
                    member.atuacao ?? ""
                ).includes(normalizedSearch);

                if (
                    !matchesName &&
                    !matchesGithub &&
                    !matchesEmail &&
                    !matchesCargo &&
                    !matchesAtuacao
                ) {
                    return false;
                }
            }

            // Filtro de atuação
            if (filters.atuacao) {
                const normalizedAffinity = normalizeText(
                    member.atuacao
                );

                if (normalizedAffinity !== filters.atuacao) {
                    return false;
                }
            }

            // Filtro de cargo
            if (filters.cargo) {
                const normalizedRole = normalizeText(
                    member.cargo
                );

                if (normalizedRole !== filters.cargo) {
                    return false;
                }
            }

            // Filtro de aptidão para ensinar
            if (filters.canTeach) {
                const isMentor = Boolean(member.canTeach);

                if (
                    filters.canTeach === "sim" &&
                    !isMentor
                ) {
                    return false;
                }

                if (
                    filters.canTeach === "nao" &&
                    isMentor
                ) {
                    return false;
                }
            }

            return true;
        });

    }, [searchQuery, filters, members]);

    // ==========================================
    // SELECIONAR FUNCIONÁRIO
    // ==========================================

    const handleSelectMember = (member: Usuario) => {
        setSelectedMemberId((prev) =>
            prev === member.usuarioId
                ? null
                : member.usuarioId
        );
    };

    // ==========================================
    // TELA
    // ==========================================

    return (
        <>
            {/* Cabeçalho */}

            <header className="header-projetos">
                <h1>Lista de Funcionários</h1>
            </header>

            {/* Pesquisa e filtros */}

            <div className="projetos-controls">

                {/* Pesquisa */}

                <div className="campo-form header-search">

                    <img
                        src="/icon/IPesquisa.svg"
                        alt=""
                        className="input-icon"
                    />

                    <input
                        type="text"
                        id="pesquisa"
                        className="input"
                        placeholder=" "
                        value={searchQuery}
                        onChange={(e) =>
                            setSearchQuery(e.target.value)
                        }
                    />

                    <label
                        htmlFor="pesquisa"
                        className="label"
                    >
                        Pesquise...
                    </label>

                    {searchQuery && (
                        <button
                            type="button"
                            className="search-clear-btn"
                            onClick={() => setSearchQuery("")}
                            aria-label="Limpar pesquisa"
                        >
                            ×
                        </button>
                    )}

                </div>

                {/* Filtros */}

                <FilterMenu
                    id="menu-filtros-funcionarios"
                    ariaLabel="Filtros de funcionários"
                    fields={EMPLOYEE_FILTER_FIELDS}
                    values={filters}
                    onChange={handleFilterChange}
                    onClear={handleClearFilters}
                />

            </div>

            {/* Lista e painel lateral */}

            <section
                className="row flex-1"
                style={{
                    minHeight: 0,
                    alignItems: "stretch",
                    gap: "2rem",
                }}
            >

                {/* Lista de funcionários */}

                <div
                    style={{
                        flex: 1,
                        minWidth: 0,
                        width: "100%",
                        height: "95%",
                    }}
                >

                    {isLoading ? (
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "100%",
                            }}
                        >
                            <p>Carregando funcionários...</p>
                        </div>
                    ) : (
                        <ListaF
                            members={filteredMembers}
                            onSelectMember={handleSelectMember}
                            selectedMemberId={selectedMemberId}
                        />
                    )}

                </div>

                {/* Painel lateral */}

                <div style={{ height: "95%" }}>

                    <div
                        key="overview"
                        className="panel-enter"
                        style={{
                            height: "100%",
                        }}
                    >
                    </div>

                </div>

            </section>
        </>
    );
}
</file>

<file path="src/app/(sistema)/(funcionarios)/NovoFuncionario/NF.module.css">
.formWrapper {
  min-height: 0;
  overflow-y: auto;
}

.equalRow {
  align-items: stretch;
}

.equalRow > section {
  height: 100%;
}

/* Alinha a base do título e a linha inferior com o L4 da sidebar */
.formWrapperHeader {
  display: flex;
  align-items: flex-end;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid var(--preto);
}

.formWrapperHeader h1 {
  font-size: 3rem;
  line-height: 1;
  font-weight: 700;
  margin: 0;
}
</file>

<file path="src/app/(sistema)/(funcionarios)/NovoFuncionario/page.tsx">
"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CriarFuncionario } from "@/src/@types/usuario";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";

import {
  User,
  Mail,
  Briefcase,
  GraduationCap,
  Camera,
  Upload,
  Eye,
  X,
  ChevronDown,
} from "lucide-react";

import { cargoService } from "@/src/services/api/cargoService";
import { atuacaoService } from "@/src/services/api/atuacaoService";
import { UsuarioService } from '@/src/services/api/usuarioService';

import styles from "./NF.module.css";

// ==========================================
// ÍCONE DO GITHUB
// ==========================================

function GithubIcon({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

// ==========================================
// CONVERTER IMAGEM PARA BASE64
// ==========================================

function arquivoParaBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        resolve(reader.result.split(",")[1]);
      } else {
        reject(new Error("Erro ao converter imagem."));
      }
    };

    reader.onerror = () => {
      reject(reader.error || new Error("Erro ao ler a imagem."));
    };

    reader.readAsDataURL(file);
  });
}

// ==========================================
// VALIDAR IMAGEM
// ==========================================

function validarImagem(file: File): string | null {
  const formatosAceitos = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (!formatosAceitos.includes(file.type)) {
    return "Selecione uma imagem JPG, PNG ou WEBP.";
  }

  if (file.size > 2 * 1024 * 1024) {
    return "A imagem deve ter no máximo 2 MB.";
  }

  return null;
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function CadastroFuncionarios() {
  const router = useRouter();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

  // ==========================================
  // LISTAR CARGOS E ATUAÇÕES
  // ==========================================

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        const [listaCargo, listaAtuacao] = await Promise.all([
          cargoService.ListarCargo(),
          atuacaoService.ListarAtuacao(),
        ]);

        if (!ativo) return;

        setCargos(listaCargo);
        setAtuacoes(listaAtuacao);
      } catch (error) {
        console.error(
          "Erro ao carregar cargos e atuações:",
          error
        );

        alert(
          "Não foi possível carregar os cargos e as atuações."
        );
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, []);

  // ==========================================
  // PREVIEW DA IMAGEM
  // ==========================================

  useEffect(() => {
    if (!selectedFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);

    setPreviewUrl(objectUrl);

    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [selectedFile]);

  // ==========================================
  // SELECIONAR IMAGEM
  // ==========================================

  const selecionarImagem = (file: File | null) => {
    if (!file) return;

    const erro = validarImagem(file);

    if (erro) {
      alert(erro);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      return;
    }

    setSelectedFile(file);
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    selecionarImagem(event.target.files?.[0] ?? null);
  };

  // ==========================================
  // ARRASTAR E SOLTAR IMAGEM
  // ==========================================

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>
  ) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0] ?? null;

    if (!file) return;

    selecionarImagem(file);

    if (fileInputRef.current && !validarImagem(file)) {
      const dataTransfer = new DataTransfer();

      dataTransfer.items.add(file);

      fileInputRef.current.files = dataTransfer.files;
    }
  };

  // ==========================================
  // CADASTRAR FUNCIONÁRIO
  // ==========================================

  async function SalvarUsuario(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isLoading) return;

    const form = event.currentTarget;

    try {
      setIsLoading(true);

      const formData = new FormData(form);

      const cargoId = Number(formData.get("cargo"));
      const atuacaoId = Number(formData.get("atuacao"));

      const dataAdmissao = String(
        formData.get("dataAdmissao") ?? ""
      );

      const aptoAEnsinar = String(
        formData.get("aptoAEnsinar") ?? ""
      );

      // Validar cargo
      if (!Number.isInteger(cargoId) || cargoId <= 0) {
        alert("Selecione um cargo válido.");
        return;
      }

      // Validar atuação
      if (!Number.isInteger(atuacaoId) || atuacaoId <= 0) {
        alert("Selecione uma atuação válida.");
        return;
      }

      // Validar data
      if (!dataAdmissao) {
        alert("Informe a data de admissão.");
        return;
      }

      // Validar aptidão
      if (!["sim", "nao"].includes(aptoAEnsinar)) {
        alert(
          "Informe se o funcionário está apto a ensinar."
        );
        return;
      }

      const nomeUsuario = String(
        formData.get("nome") ?? ""
      ).trim();

      const emailPessoal = String(
        formData.get("emailPessoal") ?? ""
      ).trim();

      const nomeGit = String(
        formData.get("githubUser") ?? ""
      ).trim();

      const emailsGit = String(
        formData.get("githubEmail") ?? ""
      ).trim();

      if (
        !nomeUsuario ||
        !emailPessoal ||
        !nomeGit ||
        !emailsGit
      ) {
        alert("Preencha todos os campos obrigatórios.");
        return;
      }

      // Montar objeto para a API
      const dados: CriarFuncionario = {
        nomeUsuario,
        emailPessoal,
        nomeGit,
        emailsGit,
        dataAdmissao: `${dataAdmissao}T00:00:00`,
        cargoId,
        atuacaoId,
        aptoAEnsinar,
        imagem: selectedFile
          ? await arquivoParaBase64(selectedFile)
          : null,
      };

      console.log("Dados enviados para API:", dados);

      // POST /api/Usuario
      await UsuarioService.CadastrarUsuario(dados);

      alert("Funcionário cadastrado com sucesso!");

      // Limpar formulário
      form.reset();

      setSelectedFile(null);
      setIsPreviewOpen(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error(
        "Erro ao cadastrar funcionário:",
        error
      );

      alert(
        "Não foi possível cadastrar o funcionário. Verifique os dados e tente novamente."
      );
    } finally {
      setIsLoading(false);
    }
  }

  // ==========================================
  // RENDERIZAÇÃO
  // ==========================================

  return (
    <>
      <header className={`header-form ${styles.formWrapperHeader}`}>
        <h1>Novo Funcionário</h1>
      </header>

      <form
        onSubmit={SalvarUsuario}
        className={`container-25op form-card flex-1 panel-enter ${styles.formWrapper}`}
      >
        {/* SEÇÃO 1: DADOS PESSOAIS E GITHUB */}

        <section className="form-section-card">
          <div className="form-section-header">
            <User
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />

            <h3>Dados</h3>
          </div>

          <div className="form-section-grid-2">
            {/* Nome */}

            <div className="form-group">
              <label
                htmlFor="nome"
                className="form-field-label"
              >
                Nome <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <User
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />

                <input
                  id="nome"
                  type="text"
                  name="nome"
                  placeholder="Nome completo"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>

            {/* E-mail pessoal */}

            <div className="form-group">
              <label
                htmlFor="emailPessoal"
                className="form-field-label"
              >
                E-mail Pessoal{" "}
                <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <Mail
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />

                <input
                  id="emailPessoal"
                  type="email"
                  name="emailPessoal"
                  placeholder="exemplo@email.com"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>

            {/* Nome GitHub */}

            <div className="form-group">
              <label
                htmlFor="githubUser"
                className="form-field-label"
              >
                Nome do GitHub{" "}
                <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <GithubIcon
                  size={16}
                  className="input-leading-icon"
                />

                <input
                  id="githubUser"
                  type="text"
                  name="githubUser"
                  placeholder="ex.: kevssiamilena"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>

            {/* E-mail GitHub */}

            <div className="form-group">
              <label
                htmlFor="githubEmail"
                className="form-field-label"
              >
                E-mail do GitHub{" "}
                <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <Mail
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />

                <input
                  id="githubEmail"
                  type="email"
                  name="githubEmail"
                  placeholder="ex.: user@github.com"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 2: INFORMAÇÕES PROFISSIONAIS E REGISTRO */}

        <div className="form-sections-row">
          {/* Informações profissionais */}

          <section className="form-section-card">
            <div className="form-section-header">
              <Briefcase
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />

              <h3>Informações Profissionais</h3>
            </div>

            <div className="form-section-grid-2">
              {/* Atuação */}

              <div className="form-group">
                <label
                  htmlFor="atuacao"
                  className="form-field-label"
                >
                  Atuação{" "}
                  <span className="required-mark">*</span>
                </label>

                <div className="campo-select">
                  <select
                    name="atuacao"
                    id="atuacao"
                    className="select select-card"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Selecione
                    </option>

                    {atuacoes.map((item) => (
                      <option
                        key={item.atuacaoId}
                        value={item.atuacaoId}
                      >
                        {item.nomeAtuacao}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={17}
                    strokeWidth={2.4}
                    className="select-chevron-icon"
                  />
                </div>
              </div>

              {/* Cargo */}

              <div className="form-group">
                <label
                  htmlFor="cargo"
                  className="form-field-label"
                >
                  Cargo{" "}
                  <span className="required-mark">*</span>
                </label>

                <div className="campo-select">
                  <select
                    name="cargo"
                    id="cargo"
                    className="select select-card"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Selecione
                    </option>

                    {cargos.map((item) => (
                      <option
                        key={item.cargoId}
                        value={item.cargoId}
                      >
                        {item.nomeCargo}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={17}
                    strokeWidth={2.4}
                    className="select-chevron-icon"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Ensino e registro */}

          <section className="form-section-card">
            <div className="form-section-header">
              <GraduationCap
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />

              <h3>Ensino e Registro</h3>
            </div>

            <div className="form-section-grid-2">
              {/* Data de admissão */}

              <div className="form-group">
                <label
                  htmlFor="dataAdmissao"
                  className="form-field-label"
                >
                  Data de Admissão{" "}
                  <span className="required-mark">*</span>
                </label>

                <input
                  id="dataAdmissao"
                  type="date"
                  name="dataAdmissao"
                  className="input-card"
                  required
                />
              </div>

              {/* Apto a ensinar */}

              <div className="form-group">
                <label
                  htmlFor="aptoAEnsinar"
                  className="form-field-label"
                >
                  Apto a Ensinar{" "}
                  <span className="required-mark">*</span>
                </label>

                <div className="campo-select">
                  <select
                    name="aptoAEnsinar"
                    id="aptoAEnsinar"
                    className="select select-card"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Selecione
                    </option>

                    <option value="sim">Sim</option>
                    <option value="nao">Não</option>
                  </select>

                  <ChevronDown
                    size={17}
                    strokeWidth={2.4}
                    className="select-chevron-icon"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* SEÇÃO 3: FOTO DO FUNCIONÁRIO */}

        <section className="form-section-card">
          <div className="form-section-header">
            <Camera
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />

            <h3>Foto do Funcionário</h3>
          </div>

          <div
            className={`file-dropzone ${
              isDragging ? "dragging" : ""
            } ${selectedFile ? "has-file" : ""}`}
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(event) => {
              event.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              name="foto"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleFileChange}
              className="file-dropzone-input"
              onClick={(event) => event.stopPropagation()}
            />

            <div className="file-dropzone-content">
              <div className="file-dropzone-badge">
                <Upload
                  size={21}
                  strokeWidth={2.2}
                />
              </div>

              <div className="file-dropzone-text">
                <span className="file-dropzone-title">
                  {selectedFile
                    ? selectedFile.name
                    : "Clique ou arraste uma foto aqui"}
                </span>

                <span className="file-dropzone-subtitle">
                  {selectedFile
                    ? `${(
                        selectedFile.size / 1024
                      ).toFixed(0)} KB — clique para substituir`
                    : "Formatos aceitos: JPG, PNG ou WEBP (máx. 2 MB)"}
                </span>
              </div>
            </div>

            {selectedFile && previewUrl && (
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  setIsPreviewOpen(true);
                }}
                className="file-preview-btn"
              >
                <Eye
                  size={16}
                  strokeWidth={2.2}
                />

                Visualizar
              </button>
            )}
          </div>
        </section>

        {/* RODAPÉ DE AÇÕES */}

        <div className="form-actions-start">
          <button
            type="button"
            onClick={() => router.back()}
            className="big-button-voltar"
            disabled={isLoading}
          >
            Voltar
          </button>

          <button
            type="submit"
            className="big-button"
            disabled={isLoading}
          >
            {isLoading
              ? "Cadastrando..."
              : "Cadastrar"}
          </button>
        </div>
      </form>

      {/* MODAL DE PREVIEW DA FOTO */}

      {isPreviewOpen && selectedFile && previewUrl && (
        <div
          className="image-preview-overlay"
          onClick={() => setIsPreviewOpen(false)}
        >
          <div
            className="image-preview-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="image-preview-header">
              <h3>Preview da Foto</h3>

              <button
                type="button"
                aria-label="Fechar preview"
                onClick={() => setIsPreviewOpen(false)}
                className="image-preview-close"
              >
                <X
                  size={18}
                  strokeWidth={2.4}
                />
              </button>
            </div>

            <div className="image-preview-frame">
              <img
                src={previewUrl}
                alt={`Preview de ${selectedFile.name}`}
                className="image-preview-img"
              />
            </div>

            <div className="image-preview-meta">
              <span className="image-preview-filename">
                {selectedFile.name}
              </span>

              <span>
                {(selectedFile.size / 1024).toFixed(0)} KB
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
</file>

<file path="src/app/(sistema)/(projetos)/ConfigurarSonarQube/ConfigurarSonarQube.module.css">
.sectionStack {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
}

.introText {
  display: block;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--preto);
  opacity: 0.88;
}

.secretBox {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1rem 1.15rem;
  border-radius: var(--borda-menor);
  background-color: rgba(255, 253, 244, 0.82);
  border: 1.5px solid rgba(57, 12, 136, 0.2);
}

.secretRow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.secretMeta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.secretLabel {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.codePill {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.6rem;
  border-radius: 8px;
  background-color: rgba(57, 12, 136, 0.09);
  border: 1px solid rgba(57, 12, 136, 0.18);
  color: var(--preto);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.86rem;
}

.chipButton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.42rem 0.85rem;
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1;
  color: var(--branco);
  background-color: var(--roxo-escuro1);
  border: 1.5px solid var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  box-shadow: none;
}

.chipButton:hover {
  background-color: var(--roxo-escuro2);
  border-color: var(--roxo-escuro2);
}

.chipButtonOutline {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.42rem 0.85rem;
  font-size: 0.86rem;
  font-weight: 700;
  line-height: 1;
  color: var(--roxo-escuro1);
  background-color: var(--branco);
  border: 1.5px solid rgba(57, 12, 136, 0.35);
  border-radius: var(--borda-menor);
  box-shadow: none;
}

.chipButtonOutline:hover {
  background-color: var(--roxo-claro3);
  border-color: var(--roxo-escuro1);
}

.chipButtonActive {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.48rem 1rem;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1;
  color: var(--branco);
  background-color: var(--roxo-escuro1);
  border: 1.5px solid var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  box-shadow: none;
}

.optionGroup {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.55rem;
  margin-top: 0.25rem;
}

.tokenBox {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border-radius: var(--borda-menor);
  background-color: rgba(249, 238, 114, 0.24);
  border: 1.5px solid rgba(17, 14, 0, 0.22);
}

.tokenInputRow {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
}

.tokenInput {
  flex: 1;
  min-width: 0;
  padding: 0.55rem 0.8rem;
  border-radius: var(--borda-menor);
  background-color: var(--branco);
  border: 1.5px solid rgba(57, 12, 136, 0.28);
  color: var(--preto);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.88rem;
}

.tokenWarning {
  display: flex;
  align-items: flex-start;
  gap: 0.55rem;
  font-size: 0.88rem;
  line-height: 1.45;
  color: var(--preto);
}

.codeHeader {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.codeBlock {
  display: block;
  width: 100%;
  padding: 1rem 1.1rem;
  margin: 0;
  border-radius: var(--borda-menor);
  background-color: #1b1429;
  color: var(--branco);
  border: 1.5px solid rgba(57, 12, 136, 0.35);
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.85rem;
  line-height: 1.55;
  overflow: auto;
  max-height: 340px;
  white-space: pre;
}

.infoBanner {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  margin-top: 0.6rem;
  padding: 0.7rem 0.9rem;
  border-radius: var(--borda-menor);
  background-color: var(--roxo-claro3);
  border: 1px solid rgba(57, 12, 136, 0.22);
  color: var(--preto);
  font-size: 0.88rem;
}

.errorText {
  display: block;
  color: var(--vermelho);
  font-size: 0.88rem;
  font-weight: 700;
}

.mutedNote {
  display: block;
  font-size: 0.85rem;
  color: var(--preto);
  opacity: 0.78;
}
</file>

<file path="src/app/(sistema)/(projetos)/ConfigurarSonarQube/page.tsx">
"use client";

import React from "react";
import {
  ShieldCheck,
  GitBranch,
  Copy,
  Check,
  KeyRound,
  Trash2,
  AlertTriangle,
  Info,
} from "lucide-react";
import {
  useConfigurarSonarQube,
  SonarWorkflowTipo,
  SonarRunnerOS,
} from "@/src/hooks/useConfigurarSonarQube";
import npStyles from "@/src/app/(sistema)/(projetos)/NovoProjeto/NP.module.css";
import styles from "./ConfigurarSonarQube.module.css";

interface ConfigurarSonarQubeProps {
  projetoSonarId?: string;
  projetoId?: number | string;
  projectKey?: string;
  sonarHostUrl?: string;
  onVoltar?: () => void;
  onPular?: () => void;
  onConcluir?: (dados: {
    workflowTipo: SonarWorkflowTipo;
    os?: SonarRunnerOS;
    tokenGerado: boolean;
    pulado?: boolean;
  }) => void;
}

const WORKFLOW_OPTIONS: SonarWorkflowTipo[] = ["Maven", "JS/TS & Web", ".NET"];
const OS_OPTIONS: SonarRunnerOS[] = ["Linux", "Windows", "macOS"];

export default function ConfigurarSonarQube({
  projetoSonarId,
  projetoId,
  projectKey = "SkaL4ble",
  sonarHostUrl = "http://localhost:9000",
  onVoltar,
  onPular,
  onConcluir,
}: ConfigurarSonarQubeProps) {
  const {
    workflowTipo,
    setWorkflowTipo,
    osSelecionado,
    setOsSelecionado,
    tokenGerado,
    gerandoToken,
    erroToken,
    tokenConfirmado,
    copiadoKey,
    sonarPropertiesContent,
    yamlContent,
    copiarTexto,
    handleGerarToken,
    handleConfirmarToken,
    handleDescartarTokenVisual,
    handleVoltarClick,
    handlePularClick,
    handleSubmit,
  } = useConfigurarSonarQube({
    projetoSonarId,
    projetoId,
    projectKey,
    sonarHostUrl,
    onVoltar,
    onPular,
    onConcluir,
  });

  return (
    <>
      <header className={`header-form ${npStyles.formWrapperHeader}`}>
        <h1>Configurar SonarQube — GitHub Actions</h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className={`container-25op form-card flex-1 panel-enter ${npStyles.formWrapper}`}
      >
        <div className={styles.sectionStack}>
          {/* SEÇÃO 1: GITHUB SECRETS */}
          <section className="form-section-card">
            <div className="form-section-header">
              <ShieldCheck
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>1. Create GitHub Secrets</h3>
            </div>

            <p className={styles.introText}>
              No seu repositório do GitHub, vá em{" "}
              <strong>Settings &gt; Secrets and variables &gt; Actions</strong>{" "}
              e crie os seguintes secrets (método de análise:{" "}
              <strong>GitHub CI</strong>):
            </p>

            {/* Secret 1: SONAR_TOKEN */}
            <div className={styles.secretBox}>
              <div className={styles.secretRow}>
                <div className={styles.secretMeta}>
                  <span className={styles.secretLabel}>Name:</span>
                  <code className={styles.codePill}>SONAR_TOKEN</code>
                  <button
                    type="button"
                    onClick={() =>
                      copiarTexto("SONAR_TOKEN", "secret-token-name")
                    }
                    className={styles.chipButtonOutline}
                    aria-label="Copiar nome SONAR_TOKEN"
                  >
                    {copiadoKey === "secret-token-name" ? (
                      <>
                        <Check size={14} /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleGerarToken}
                  disabled={gerandoToken}
                  className={styles.chipButton}
                >
                  <KeyRound size={15} strokeWidth={2.2} />
                  {gerandoToken ? "Gerando token..." : "Generate a token"}
                </button>
              </div>

              {erroToken && (
                <p role="alert" className={styles.errorText}>
                  {erroToken}
                </p>
              )}

              {tokenGerado && (
                <div className={styles.tokenBox}>
                  <span className={styles.secretLabel}>
                    Analyze &ldquo;{projectKey}&rdquo;:
                  </span>

                  <div className={styles.tokenInputRow}>
                    <input
                      type="text"
                      readOnly
                      value={tokenGerado}
                      className={styles.tokenInput}
                    />

                    <button
                      type="button"
                      onClick={() => copiarTexto(tokenGerado, "token-valor")}
                      className={styles.chipButtonOutline}
                      aria-label="Copiar token gerado"
                    >
                      {copiadoKey === "token-valor" ? (
                        <>
                          <Check size={14} /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleDescartarTokenVisual}
                      className="multiselect-tag-remove"
                      aria-label="Ocultar token da tela"
                      title="Ocultar token da tela"
                    >
                      <Trash2 size={16} strokeWidth={2.2} />
                    </button>
                  </div>

                  <div className={styles.tokenWarning}>
                    <AlertTriangle
                      size={17}
                      style={{ flexShrink: 0, marginTop: "0.1rem" }}
                    />
                    <span>
                      New token <strong>&ldquo;{tokenGerado}&rdquo;</strong> has
                      been created. Make sure you copy it now, you won&apos;t
                      be able to see it again!
                    </span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      onClick={handleConfirmarToken}
                      className={styles.chipButton}
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {tokenConfirmado && !tokenGerado && (
                <p className={styles.mutedNote}>
                  Token gerado e confirmado. Caso precise de outro, clique em{" "}
                  <strong>Generate a token</strong> novamente.
                </p>
              )}
            </div>

            {/* Secret 2: SONAR_HOST_URL */}
            <div className={styles.secretBox}>
              <div className={styles.secretRow}>
                <div className={styles.secretMeta}>
                  <span className={styles.secretLabel}>Name:</span>
                  <code className={styles.codePill}>SONAR_HOST_URL</code>
                  <span className={styles.secretLabel}>Value:</span>
                  <code className={styles.codePill}>{sonarHostUrl}</code>
                </div>

                <button
                  type="button"
                  onClick={() => copiarTexto(sonarHostUrl, "sonar-host-url")}
                  className={styles.chipButtonOutline}
                >
                  {copiadoKey === "sonar-host-url" ? (
                    <>
                      <Check size={14} /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy URL
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* SEÇÃO 2: WORKFLOW YAML FILE */}
          <section className="form-section-card">
            <div className="form-section-header">
              <GitBranch
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>2. Create Workflow YAML File</h3>
            </div>

            <div className="form-group">
              <label className="form-field-label">
                What option best describes your project?
              </label>

              <div
                role="group"
                aria-label="Tipo de workflow do projeto"
                className={styles.optionGroup}
              >
                {WORKFLOW_OPTIONS.map((opcao) => {
                  const ativo = workflowTipo === opcao;
                  return (
                    <button
                      key={opcao}
                      type="button"
                      onClick={() => setWorkflowTipo(opcao)}
                      className={
                        ativo
                          ? styles.chipButtonActive
                          : styles.chipButtonOutline
                      }
                    >
                      {opcao}
                    </button>
                  );
                })}
              </div>
            </div>

            {workflowTipo === "JS/TS & Web" && (
              <>
                <div className="form-group" style={{ marginTop: "1rem" }}>
                  <div className={styles.codeHeader}>
                    <label
                      className="form-field-label"
                      style={{ margin: 0 }}
                    >
                      Create a <code>sonar-project.properties</code> file in
                      your repository and paste the following code:
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        copiarTexto(sonarPropertiesContent, "sonar-properties")
                      }
                      className={styles.chipButtonOutline}
                    >
                      {copiadoKey === "sonar-properties" ? (
                        <>
                          <Check size={14} /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <pre className={styles.codeBlock}>
                    <code>{sonarPropertiesContent}</code>
                  </pre>

                  <div className={styles.infoBanner}>
                    <Info size={16} style={{ flexShrink: 0 }} />
                    <span>
                      Repeat this step for all the projects in your monorepo
                    </span>
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: "1rem" }}>
                  <label className="form-field-label">What is your OS?</label>

                  <div
                    role="group"
                    aria-label="Sistema operacional do runner"
                    className={styles.optionGroup}
                  >
                    {OS_OPTIONS.map((os) => {
                      const ativo = osSelecionado === os;
                      return (
                        <button
                          key={os}
                          type="button"
                          onClick={() => setOsSelecionado(os)}
                          className={
                            ativo
                              ? styles.chipButtonActive
                              : styles.chipButtonOutline
                          }
                        >
                          {os}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div className="form-group" style={{ marginTop: "1rem" }}>
              <div className={styles.codeHeader}>
                <label className="form-field-label" style={{ margin: 0 }}>
                  {workflowTipo === "JS/TS & Web" ? "4. " : ""}
                  Create or update your{" "}
                  <code>.github/workflows/build.yml</code> YAML file with the
                  following content:
                </label>

                <button
                  type="button"
                  onClick={() => copiarTexto(yamlContent, "yaml-workflow")}
                  className={styles.chipButtonOutline}
                >
                  {copiadoKey === "yaml-workflow" ? (
                    <>
                      <Check size={14} /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy
                    </>
                  )}
                </button>
              </div>

              <pre className={styles.codeBlock}>
                <code>{yamlContent}</code>
              </pre>
            </div>
          </section>

          {/* NAVEGAÇÃO */}
          <div className="form-actions-start">
            {onVoltar && (
              <button
                type="button"
                onClick={handleVoltarClick}
                className="big-button-voltar"
              >
                Voltar
              </button>
            )}

            <button
              type="button"
              onClick={handlePularClick}
              className="big-button-voltar"
            >
              Pular por agora
            </button>

            <button type="submit" className="big-button">
              Concluir
            </button>
          </div>
        </div>
      </form>
    </>
  );
}
</file>

<file path="src/app/(sistema)/(projetos)/DetalhesProjeto/[id]/DetalhesProjeto.module.css">
.detalhesPage {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow-y: auto;
  padding-bottom: 1.25rem;
}

.controlsRow {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.85rem;
}

.todoBtn {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 1.65rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1.12rem;
  font-weight: 700;
  text-decoration: none;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  flex-shrink: 0;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.todoBtn:hover {
  background-color: var(--roxo-escuro2);
}

.todoBtn:active {
  background-color: var(--preto);
}

.issuesBtn {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 1.65rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1.12rem;
  font-weight: 700;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.issuesBtn:hover {
  background-color: var(--roxo-escuro2);
}

.issuesBtn:active {
  background-color: var(--preto);
}

/* ~65% Informações Gerais | ~35% Ferramentas no Projeto */
.detalhesGrid {
  display: grid;
  grid-template-columns: minmax(0, 1.85fr) minmax(0, 1fr);
  gap: 1.5rem;
  align-items: stretch;
  width: 100%;
  flex: 1;
  min-height: 0;
}

.colunaEsquerda {
  display: flex;
  flex-direction: column;
  width: 100%;
  min-width: 0;
}

.sectionCard {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  width: 100%;
  padding: 1.5rem 1.75rem;
  background-color: rgba(255, 253, 244, 0.52);
  border: 1px solid rgba(188, 177, 248, 0.85);
  border-radius: 14px;
  box-shadow: var(--sombra-suave);
}

.sectionCardFull {
  height: 100%;
}

.sectionHeader {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.7rem;
  padding-bottom: 0.6rem;
  border-bottom: 1.5px solid rgba(188, 177, 248, 0.8);
}

.sectionHeaderCentered {
  justify-content: center;
  text-align: center;
}

.sectionHeader h2 {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.65rem;
  font-weight: 700;
  line-height: 1.15;
  color: var(--roxo-escuro1);
}

.sectionIcon {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

/* Status e Tipo lado a lado, sem bolinhas, com rótulo acima */
.badgesRow {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  width: 100%;
}

.infoLista {
  display: flex;
  flex-direction: column;
  gap: 1.05rem;
  margin: 0;
  padding: 0;
  list-style: none;
  width: 100%;
}

.infoBlock {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  width: 100%;
  min-width: 0;
}

.itemLabel {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--roxo-escuro2);
  margin: 0;
}

.infoItem {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.85rem;
  width: 100%;
  padding: 0.9rem 1.25rem;
  background-color: var(--branco);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--preto);
  min-width: 0;
}

.infoIcon {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

.repoLink {
  color: var(--roxo-escuro1);
  text-decoration: underline;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 1rem;
}

.repoLink:hover {
  color: var(--roxo-escuro2);
}

/* Botão dentro de Informações Gerais para abrir Descrição e Documentação */
.docModalTriggerWrap {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-top: 0.25rem;
}

.docModalBtn {
  display: inline-flex;
  flex-direction: row;
  align-items: center;
  gap: 0.65rem;
  padding: 0.75rem 1.4rem;
  background-color: var(--roxo-claro3);
  color: var(--preto);
  border: 1.5px solid var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.docModalBtn:hover {
  background-color: var(--roxo-claro2);
}

.docModalBtn:active {
  background-color: var(--roxo-claro1);
}

/* Container de Ferramentas com espaço amplo para o gráfico */
.ferramentasContainer {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: 1.25rem;
  width: 100%;
  height: 100%;
  min-width: 0;
  padding: 1.5rem 1.6rem;
}

.ferramentasContainer .sectionHeader {
  width: 100%;
}

.graficoWrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  flex: 1;
  min-height: 320px;
}

/* Modais */
.modalBackdrop {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: rgba(17, 14, 0, 0.45);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.modalCard {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: min(44rem, 100%);
  max-height: 85vh;
  overflow-y: auto;
  padding: 1.65rem 1.85rem;
  background-color: var(--branco);
  border: 1.5px solid var(--roxo-escuro1);
  border-radius: 16px;
  box-shadow: var(--sombra);
}

.modalHeader {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.7rem;
  border-bottom: 1.5px solid rgba(188, 177, 248, 0.85);
}

.modalTitleGroup {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.modalHeader h2 {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.modalCloseBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.35rem;
  height: 2.35rem;
  padding: 0;
  background-color: var(--roxo-claro3);
  color: var(--preto);
  border: 1px solid rgba(57, 12, 136, 0.25);
  border-radius: var(--borda-menor);
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.2s ease;
}

.modalCloseBtn:hover {
  background-color: var(--roxo-claro2);
}

.modalBody {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  width: 100%;
}

.descricaoBox {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 0.85rem;
  padding: 1rem 1.2rem;
  background-color: rgba(255, 253, 244, 0.85);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
}

.descricaoTexto {
  margin: 0;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1.05rem;
  font-weight: 400;
  line-height: 1.55;
  color: var(--preto);
}

.docsLista {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
}

.docRow {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.85rem;
  width: 100%;
  padding: 0.8rem 1.15rem;
  background-color: rgba(255, 253, 244, 0.85);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
  min-width: 0;
}

.docMeta {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  min-width: 0;
  flex: 1;
}

.docTitulo {
  font-family: var(--font-sansation), system-ui, sans-serif;
  color: var(--preto);
  font-size: 1.05rem;
  font-weight: 700;
}

/* Placeholder SonarQube */
.sonarPlaceholderBanner {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.15rem;
  background-color: rgba(188, 177, 248, 0.25);
  border: 1px dashed var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--preto);
}

.sonarResumoGrid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.85rem;
  width: 100%;
}

.sonarResumoCard {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 0.9rem 1rem;
  background-color: rgba(255, 253, 244, 0.85);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
}

.sonarResumoValor {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.sonarIssueCard {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.9rem 1.15rem;
  background-color: rgba(255, 253, 244, 0.85);
  border: 1.5px solid rgba(57, 12, 136, 0.18);
  border-radius: var(--borda-menor);
}

.sonarIssueTop {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.sonarBadge {
  display: inline-flex;
  align-items: center;
  padding: 0.25rem 0.65rem;
  background-color: var(--roxo-claro3);
  border: 1px solid rgba(57, 12, 136, 0.25);
  border-radius: 999px;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.sonarSubinfo {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 400;
  color: var(--preto);
  opacity: 0.85;
}

.modalFooter {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding-top: 0.35rem;
}

.modalOkBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.6rem 1.5rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1rem;
  font-weight: 700;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  cursor: pointer;
}

.modalOkBtn:hover {
  background-color: var(--roxo-escuro2);
}

@media (max-width: 1024px) {
  .detalhesGrid {
    grid-template-columns: 1fr;
  }

  .sectionCardFull,
  .ferramentasContainer {
    height: auto;
  }
}

@media (max-width: 640px) {
  .badgesRow,
  .sonarResumoGrid {
    grid-template-columns: 1fr;
  }

  .sectionCard,
  .ferramentasContainer,
  .modalCard {
    padding: 1.15rem;
  }

  .sectionHeader h2,
  .modalHeader h2 {
    font-size: 1.35rem;
  }

  .infoItem,
  .docRow {
    font-size: 1rem;
  }
}
</file>

<file path="src/app/(sistema)/(projetos)/DetalhesProjeto/[id]/page.tsx">
"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  ListChecks,
  Info,
  Calendar,
  FolderGit2,
  Code2,
  Activity,
  Layers,
  FileText,
  ExternalLink,
  BookOpen,
  Bug,
  ShieldAlert,
  X,
} from "lucide-react";
import {
  CustomPieChart,
  PieDataItem,
} from "@/src/components/ui/(graficos)/pie/CustomPieChart";
import { Projeto } from "@/src/@types/projeto";
import { projetoService } from "@/src/services/api/projetoService";
import styles from "./DetalhesProjeto.module.css";

interface FerramentaProjeto {
  id: string;
  nome: string;
  cor: string;
  percentual: number;
  valorGrafico: number;
}

interface DocumentacaoItem {
  id: string;
  titulo: string;
  url: string;
}

interface SonarIssuePlaceholder {
  id: string;
  severidade: string;
  tipo: string;
  mensagem: string;
  arquivo: string;
}

function GithubIcon({
  size = 22,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

const FERRAMENTAS_FALLBACK: FerramentaProjeto[] = [
  {
    id: "dotnet",
    nome: ".NET (C#)",
    cor: "#390c88",
    percentual: 45,
    valorGrafico: 45,
  },
  {
    id: "python",
    nome: "Python",
    cor: "#710ec8",
    percentual: 30,
    valorGrafico: 30,
  },
  {
    id: "javascript",
    nome: "JavaScript",
    cor: "#f9ee72",
    percentual: 25,
    valorGrafico: 25,
  },
];

const DOCUMENTACOES_FALLBACK: DocumentacaoItem[] = [];

// TODO: Substituir por dados vindos da integração com o SonarQube
const SONARQUBE_ISSUES_PLACEHOLDER: SonarIssuePlaceholder[] = [
  {
    id: "SQ-PLACEHOLDER-1",
    severidade: "Major",
    tipo: "Code Smell",
    mensagem:
      "Placeholder de issue do SonarQube — integração será conectada futuramente.",
    arquivo: "src/exemplo/servico.ts",
  },
  {
    id: "SQ-PLACEHOLDER-2",
    severidade: "Minor",
    tipo: "Maintainability",
    mensagem:
      "Exemplo de item aguardando sincronização com o servidor SonarQube.",
    arquivo: "src/exemplo/modulo.py",
  },
];

export default function DetalhesProjetoPage() {
  const params = useParams<{ id?: string }>();
  const searchParams = useSearchParams();
  const projectId = searchParams.get("id") ?? params?.id ?? "";

  const [projeto, setProjeto] = useState<Projeto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalDocAberto, setModalDocAberto] = useState(false);
  const [modalIssuesAberto, setModalIssuesAberto] = useState(false);

  const carregarProjeto = useCallback(async () => {
    if (!projectId) {
      setError("ID do projeto não informado.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const lista = await projetoService.ListarProjetos();
      const encontrado =
        (Array.isArray(lista) ? lista : []).find(
          (item) =>
            String(item.projetoId).toLowerCase() === String(projectId).toLowerCase()
        ) ?? null;

      if (!encontrado) {
        setError("Projeto não encontrado.");
        setProjeto(null);
      } else {
        setProjeto(encontrado);
      }
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
        err?.message ||
        "Não foi possível carregar os detalhes do projeto."
      );
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    carregarProjeto();
  }, [carregarProjeto]);

  useEffect(() => {
    if (!modalDocAberto && !modalIssuesAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalDocAberto(false);
        setModalIssuesAberto(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalDocAberto, modalIssuesAberto]);

  const pieData: PieDataItem[] = FERRAMENTAS_FALLBACK.map((item, index) => ({
    id: index,
    value: item.valorGrafico,
    label: item.nome,
    color: item.cor,
  }));

  if (loading) {
    return (
      <div className={`flex-1 panel-enter ${styles.detalhesPage}`}>
        <header className="header-projetos">
          <h1>Detalhes do Projeto</h1>
        </header>
        <div className="py-4" role="status" aria-live="polite">
          <p className="api-status-text api-status-loading api-status-dots">
            Carregando detalhes do projeto
          </p>
        </div>
      </div>
    );
  }

  if (error || !projeto) {
    return (
      <div className={`flex-1 panel-enter ${styles.detalhesPage}`}>
        <header className="header-projetos">
          <h1>Detalhes do Projeto</h1>
        </header>
        <div className="flex flex-col gap-4 py-4" role="alert">
          <p className="api-status-text">
            {error || "Projeto não encontrado."}
          </p>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={carregarProjeto}
              className="big-button"
              style={{ width: "fit-content", padding: "0.55rem 1.5rem" }}
            >
              Tentar novamente
            </button>
            <Link
              href="/ListaProjetos"
              className="big-button"
              style={{ width: "fit-content", padding: "0.55rem 1.5rem" }}
            >
              Voltar para a lista
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const periodoTexto =
    projeto.dataCriacao && projeto.prazo
      ? `${projeto.dataCriacao} - ${projeto.prazo}`
      : projeto.dataCriacao || projeto.prazo || "N/A";

  return (
    <div className={`flex-1 panel-enter ${styles.detalhesPage}`}>
      <header className="header-projetos">
        <h1>Detalhes de {projeto.nome}</h1>
      </header>

      <div className={`projetos-controls ${styles.controlsRow}`}>
        <Link
          href={`/projetos/${encodeURIComponent(projeto.projetoId)}/todo-list`}
          className={styles.todoBtn}
        >
          <ListChecks size={22} strokeWidth={2.2} />
          <span>To-Do List</span>
        </Link>

        <button
          type="button"
          onClick={() => setModalIssuesAberto(true)}
          className={styles.issuesBtn}
        >
          <Bug size={22} strokeWidth={2.2} />
          <span>Exibir Issues</span>
        </button>
      </div>

      <div className={styles.detalhesGrid}>
        <div className={styles.colunaEsquerda}>
          <section className={`${styles.sectionCard} ${styles.sectionCardFull}`}>
            <div className={styles.sectionHeader}>
              <FolderGit2
                size={24}
                strokeWidth={2.2}
                className={styles.sectionIcon}
              />
              <h2>Informações Gerais</h2>
            </div>

            <div className={styles.badgesRow}>
              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Status</span>
                <div className={styles.infoItem}>
                  <Activity
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>{projeto.status || "N/A"}</span>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Tipo de Projeto</span>
                <div className={styles.infoItem}>
                  <Layers
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>{projeto.nomeTipo || "N/A"}</span>
                </div>
              </div>
            </div>

            <ul className={styles.infoLista}>
              <li className={styles.infoBlock}>
                <span className={styles.itemLabel}>Link do Repositório</span>
                <div className={styles.infoItem}>
                  <GithubIcon size={22} className={styles.infoIcon} />
                  {projeto.linkRepositorio ? (
                    <a
                      href={projeto.linkRepositorio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.repoLink}
                    >
                      {projeto.linkRepositorio}
                    </a>
                  ) : (
                    <span>N/A</span>
                  )}
                </div>
              </li>

              <li className={styles.infoBlock}>
                <span className={styles.itemLabel}>Responsável pelo Cadastro</span>
                <div className={styles.infoItem}>
                  <Info
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>
                    {projeto.nomeAutor
                      ? `${projeto.nomeAutor} Cadastrou o Projeto`
                      : "Responsável não informado"}
                  </span>
                </div>
              </li>

              <li className={styles.infoBlock}>
                <span className={styles.itemLabel}>Período</span>
                <div className={styles.infoItem}>
                  <Calendar
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>{periodoTexto}</span>
                </div>
              </li>
            </ul>

            <div className={styles.docModalTriggerWrap}>
              <button
                type="button"
                onClick={() => setModalDocAberto(true)}
                className={styles.docModalBtn}
              >
                <BookOpen size={20} strokeWidth={2.2} />
                <span>Descrição e Documentação</span>
              </button>
            </div>
          </section>
        </div>

        <section className={`container-25op ${styles.ferramentasContainer}`}>
          <div className={`${styles.sectionHeader} ${styles.sectionHeaderCentered}`}>
            <Code2 size={24} strokeWidth={2.2} className={styles.sectionIcon} />
            <h2>Ferramentas no Projeto</h2>
          </div>

          <div className={styles.graficoWrapper}>
            <CustomPieChart data={pieData} />
          </div>
        </section>
      </div>

      {modalDocAberto && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-doc-titulo"
          onClick={() => setModalDocAberto(false)}
        >
          <div
            className={styles.modalCard}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <BookOpen
                  size={22}
                  strokeWidth={2.2}
                  className={styles.sectionIcon}
                />
                <h2 id="modal-doc-titulo">Descrição e Documentação</h2>
              </div>

              <button
                type="button"
                aria-label="Fechar modal"
                onClick={() => setModalDocAberto(false)}
                className={styles.modalCloseBtn}
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Descrição</span>
                <div className={styles.descricaoBox}>
                  <FileText
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <p className={styles.descricaoTexto}>
                    {projeto.descricao || "Nenhuma descrição informada para este projeto."}
                  </p>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Links de Documentação</span>
                <div className={styles.docsLista}>
                  {DOCUMENTACOES_FALLBACK.length === 0 ? (
                    <span className={styles.sonarSubinfo}>
                      Nenhuma documentação cadastrada para este projeto.
                    </span>
                  ) : (
                    DOCUMENTACOES_FALLBACK.map((doc) => (
                      <div key={doc.id} className={styles.docRow}>
                        <ExternalLink
                          size={20}
                          strokeWidth={2.2}
                          className={styles.infoIcon}
                        />
                        <div className={styles.docMeta}>
                          <span className={styles.docTitulo}>{doc.titulo}</span>
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.repoLink}
                          >
                            {doc.url}
                          </a>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button
                type="button"
                onClick={() => setModalDocAberto(false)}
                className={styles.modalOkBtn}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {modalIssuesAberto && (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-issues-titulo"
          onClick={() => setModalIssuesAberto(false)}
        >
          <div
            className={styles.modalCard}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <Bug
                  size={22}
                  strokeWidth={2.2}
                  className={styles.sectionIcon}
                />
                <h2 id="modal-issues-titulo">Issues (SonarQube)</h2>
              </div>

              <button
                type="button"
                aria-label="Fechar modal de issues"
                onClick={() => setModalIssuesAberto(false)}
                className={styles.modalCloseBtn}
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.sonarPlaceholderBanner}>
                <ShieldAlert
                  size={22}
                  strokeWidth={2.2}
                  className={styles.infoIcon}
                />
                <span>
                  Integração com o SonarQube pendente — exibindo estrutura placeholder para o projeto {projeto.nome}.
                </span>
              </div>

              <div className={styles.sonarResumoGrid}>
                <div className={styles.sonarResumoCard}>
                  <span className={styles.itemLabel}>Bugs</span>
                  <span className={styles.sonarResumoValor}>--</span>
                </div>

                <div className={styles.sonarResumoCard}>
                  <span className={styles.itemLabel}>Vulnerabilidades</span>
                  <span className={styles.sonarResumoValor}>--</span>
                </div>

                <div className={styles.sonarResumoCard}>
                  <span className={styles.itemLabel}>Code Smells</span>
                  <span className={styles.sonarResumoValor}>--</span>
                </div>
              </div>

              <div className={styles.docsLista}>
                {SONARQUBE_ISSUES_PLACEHOLDER.map((issue) => (
                  <div key={issue.id} className={styles.sonarIssueCard}>
                    <div className={styles.sonarIssueTop}>
                      <span className={styles.docTitulo}>{issue.mensagem}</span>
                      <span className={styles.sonarBadge}>
                        {issue.severidade} • {issue.tipo}
                      </span>
                    </div>
                    <span className={styles.sonarSubinfo}>
                      Arquivo: {issue.arquivo}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.modalFooter}>
              <button
                type="button"
                onClick={() => setModalIssuesAberto(false)}
                className={styles.modalOkBtn}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
</file>

<file path="src/app/(sistema)/(projetos)/ListaProjetos/page.tsx">
"use client";

import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ListaP } from "@/src/components/ui/(listas)/lista-projetos/lista";
import { Projeto } from "@/src/@types/projeto";
import { projetoService } from "@/src/services/api/projetoService";
import FilterMenu, { FilterField } from "@/src/components/ui/filter/FilterMenu";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const normalizeText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const parseDateSafe = (dateStr?: string | null) => {
  if (!dateStr || dateStr === "N/A") return NaN;

  if (dateStr.includes("/")) {
    const [day, month, year] = dateStr.split("/").map(Number);
    if (!day || !month || !year) return NaN;
    return new Date(year, month - 1, day).getTime();
  }

  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return NaN;
  const d = new Date(parsed);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};

const INITIAL_FILTERS = {
  createdAt: "",
  deadline: "",
  collaborators: "",
  type: "",
  status: "",
};

const PROJECT_FILTER_FIELDS: FilterField[] = [
  {
    key: "createdAt",
    label: "Criação",
    placeholder: "Todas as datas",
    options: [
      { value: "7d", label: "Últimos 7 dias" },
      { value: "30d", label: "Últimos 30 dias" },
      { value: "90d", label: "Últimos 3 meses" },
      { value: "mais-90d", label: "Mais de 3 meses" },
    ],
  },
  {
    key: "deadline",
    label: "Prazo",
    placeholder: "Todos os prazos",
    options: [
      { value: "atrasados", label: "Atrasados" },
      { value: "7d", label: "Próximos 7 dias" },
      { value: "30d", label: "Próximos 30 dias" },
      { value: "mais-30d", label: "Mais de 30 dias" },
    ],
  },
  {
    key: "collaborators",
    label: "N° de Colaboradores",
    placeholder: "Qualquer quantidade",
    options: [
      { value: "na", label: "0" },
      { value: "1-4", label: "1-4" },
      { value: "5-8", label: "5-8" },
      { value: "9+", label: "9+" },
    ],
  },
  {
    key: "type",
    label: "Tipo",
    placeholder: "Todos os tipos",
    options: [
      { value: "eficiencia", label: "Eficiência" },
      { value: "nivelamento", label: "Nivelamento" },
    ],
  },
  {
    key: "status",
    label: "Status",
    placeholder: "Todos os status",
    options: [
      { value: "em andamento", label: "Em Andamento" },
      { value: "atrasados", label: "Atrasados" },
      { value: "concluidos", label: "Concluídos" },
    ],
  },
];

export default function ListagemProjetos() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jaAutenticouGitHub = useRef(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [projects, setProjects] = useState<Projeto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime());
  }, []);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projetoService.ListarProjetos();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Não foi possível carregar os projetos."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fluxo inicial: verifica se veio do GitHub (?code=...) antes de buscar os projetos
  useEffect(() => {
    const code = searchParams.get("code");

    if (!code) {
      fetchProjects();
      return;
    }

    if (jaAutenticouGitHub.current) return;
    jaAutenticouGitHub.current = true;

    async function finalizarLoginGitHub() {
      try {
        setLoading(true);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/github`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        if (!res.ok) throw new Error("Falha ao autenticar com GitHub");

        const data = await res.json();
        localStorage.setItem("token", data.token);

        // Limpa "?code=..." da URL e carrega os projetos já autenticado
        router.replace("/ListaProjetos");
        await fetchProjects();
      } catch (err) {
        console.error(err);
        router.replace("/login?error=github_failed");
      }
    }

    finalizarLoginGitHub();
  }, [searchParams, router, fetchProjects]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const filteredProjects = useMemo(() => {
    const normalizedSearch = normalizeText(searchQuery);

    return projects.filter((project) => {
      if (normalizedSearch) {
        const matchesName = normalizeText(project.nome ?? "").includes(normalizedSearch);
        if (!matchesName) return false;
      }

      if (filters.createdAt && today !== null) {
        const createdTime = parseDateSafe(project.dataCriacao);
        if (Number.isNaN(createdTime)) return false;
        const daysAgo = Math.floor((today - createdTime) / MS_PER_DAY);

        if (filters.createdAt === "7d" && (daysAgo < 0 || daysAgo > 7)) return false;
        if (filters.createdAt === "30d" && (daysAgo < 0 || daysAgo > 30)) return false;
        if (filters.createdAt === "90d" && (daysAgo < 0 || daysAgo > 90)) return false;
        if (filters.createdAt === "mais-90d" && daysAgo <= 90) return false;
      }

      if (filters.deadline && today !== null) {
        const deadlineTime = parseDateSafe(project.prazo);
        const isCompleted =
          normalizeText(project.status ?? "").startsWith("concluid");

        if (Number.isNaN(deadlineTime)) {
          return false;
        }

        const daysUntil = Math.floor((deadlineTime - today) / MS_PER_DAY);

        if (filters.deadline === "atrasados" && (daysUntil >= 0 || isCompleted)) return false;
        if (filters.deadline === "7d" && (daysUntil < 0 || daysUntil > 7)) return false;
        if (filters.deadline === "30d" && (daysUntil < 0 || daysUntil > 30)) return false;
        if (filters.deadline === "mais-30d" && daysUntil <= 30) return false;
      }

      if (filters.collaborators) {
        const count = Number(project.quantidadeColaboradores ?? 0);
        if (filters.collaborators === "na" && count !== 0) return false;
        if (filters.collaborators === "1-4" && (count < 1 || count > 4)) return false;
        if (filters.collaborators === "5-8" && (count < 5 || count > 8)) return false;
        if (filters.collaborators === "9+" && count < 9) return false;
      }

      if (filters.type) {
        const normalizedType = normalizeText(project.nomeTipo ?? "");
        if (filters.type === "eficiencia" && !normalizedType.includes("eficiencia")) {
          return false;
        }
        if (filters.type === "nivelamento" && !normalizedType.includes("nivelamento")) {
          return false;
        }
      }

      if (filters.status) {
        const normalizedStatus = normalizeText(project.status ?? "");
        const deadlineTime = parseDateSafe(project.prazo);
        const isCompleted = normalizedStatus.startsWith("concluid");
        const isOverdue =
          normalizedStatus.startsWith("atrasad") ||
          (!isCompleted &&
            today !== null &&
            !Number.isNaN(deadlineTime) &&
            deadlineTime < today);

        if (filters.status === "em andamento" && !normalizedStatus.includes("andamento")) {
          return false;
        }
        if (filters.status === "atrasados" && !isOverdue) {
          return false;
        }
        if (filters.status === "concluidos" && !isCompleted) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, filters, projects, today]);

  return (
    <>
      <header className="header-projetos">
        <h1>Lista de Projetos</h1>
      </header>

      <div className="projetos-controls">
        <div className="campo-form header-search">
          <img src="/icon/IPesquisa.svg" alt="" className="input-icon" />
          <input
            type="text"
            id="pesquisa"
            className="input"
            placeholder=" "
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <label htmlFor="pesquisa" className="label">
            Pesquise...
          </label>

          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery("")}
              aria-label="Limpar pesquisa"
            >
            </button>
          )}
        </div>

        <FilterMenu
          id="menu-filtros-projetos"
          ariaLabel="Filtros de projetos"
          fields={PROJECT_FILTER_FIELDS}
          values={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />
      </div>

      <section
        className="row flex-1"
        style={{ minHeight: 0, alignItems: "stretch" }}
      >
        <div style={{ flex: 1, minWidth: 0, height: "95%" }}>
          {loading && (
            <div className="panel-enter py-4" role="status" aria-live="polite">
              <p className="api-status-text api-status-loading api-status-dots">
                Carregando projetos
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="panel-enter flex flex-col gap-4 py-4" role="alert">
              <p className="api-status-text">{error}</p>
              <button
                type="button"
                onClick={fetchProjects}
                className="big-button"
                style={{ width: "fit-content", padding: "0.55rem 1.5rem" }}
              >
                Tentar novamente
              </button>
            </div>
          )}

          {!loading && !error && <ListaP projects={filteredProjects} />}
        </div>
      </section>
    </>
  );
}
</file>

<file path="src/app/(sistema)/(projetos)/NovoProjeto/SegundaEtapa/page.tsx">
"use client";

import React from "react";
import {
  FileText,
  Link2,
  Plus,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { useNovoProjetoSegundaEtapa } from "@/src/hooks/useNovoProjetoSegundaEtapa";
import styles from "@/src/app/(sistema)/(projetos)/NovoProjeto/NP.module.css";

interface Etapa2EscopoDetalhesProps {
  onVoltar?: () => void;
  onAvancar?: () => void;
}

export default function Etapa2EscopoDetalhes({
  onVoltar,
  onAvancar,
}: Etapa2EscopoDetalhesProps) {
  const {
    descricao,
    documentacoes,
    urlDoc,
    setUrlDoc,
    erroDoc,
    handleDescricaoChange,
    handleAdicionarLink,
    handleRemoverLink,
    handleVoltarClick,
    handleSubmit,
  } = useNovoProjetoSegundaEtapa({ onVoltar, onAvancar });

  return (
    <>
      <header className={`header-form ${styles.formWrapperHeader}`}>
        <h1>Novo Projeto - 2° Etapa</h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className={`container-25op form-card flex-1 panel-enter ${styles.formWrapper}`}
      >
        <section className="form-section-card">
          <div className="form-section-header">
            <FileText
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />
            <h3>Escopo e Detalhes</h3>
          </div>

          <div className="form-group">
            <label htmlFor="descricao" className="form-field-label">
              Descrição <span className="required-mark">*</span>
            </label>

            <textarea
              id="descricao"
              name="descricao"
              rows={6}
              value={descricao}
              onChange={handleDescricaoChange}
              placeholder="Descreva detalhadamente o objetivo do projeto, contexto, requisitos técnicos e entregas esperadas..."
              className="input-card textarea-card"
              required
            />
          </div>

          <div className="form-group" style={{ marginTop: "1.25rem" }}>
            <label htmlFor="urlDoc" className="form-field-label">
              Links de documentação
            </label>

            <div className="input-with-icon">
              <Link2
                size={16}
                strokeWidth={2}
                className="input-leading-icon"
              />

              <input
                id="urlDoc"
                type="url"
                value={urlDoc}
                onChange={(e) => setUrlDoc(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAdicionarLink();
                  }
                }}
                placeholder="https://..."
                className="input-card has-icon"
              />
            </div>

            {erroDoc && (
              <p
                role="alert"
                style={{
                  color: "#f87171",
                  fontSize: "0.875rem",
                  marginTop: "0.5rem",
                }}
              >
                {erroDoc}
              </p>
            )}

            <div style={{ marginTop: "0.75rem" }}>
              <button
                type="button"
                onClick={handleAdicionarLink}
                className="big-button-voltar"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <Plus size={16} strokeWidth={2.4} />
                Adicionar link
              </button>
            </div>

            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {documentacoes.length === 0 ? (
                <p className="multiselect-empty">Nenhum link adicionado.</p>
              ) : (
                documentacoes.map((doc) => (
                  <div
                    key={doc.id}
                    className="input-card"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      padding: "0.65rem 1rem",
                    }}
                  >
                    <span
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        flex: 1,
                      }}
                    >
                      {doc.url}
                    </span>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="multiselect-tag-remove"
                        aria-label={`Abrir ${doc.url}`}
                      >
                        <ExternalLink size={16} strokeWidth={2.2} />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleRemoverLink(doc.id)}
                        className="multiselect-tag-remove"
                        aria-label={`Remover ${doc.url}`}
                      >
                        <Trash2 size={16} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Navegação */}
        <div className="form-actions-start">
          <button
            type="button"
            onClick={handleVoltarClick}
            className="big-button-voltar"
          >
            Voltar
          </button>

          <button type="submit" className="big-button">
            Avançar
          </button>
        </div>
      </form>
    </>
  );
}
</file>

<file path="src/app/(sistema)/(projetos)/NovoProjeto/TerceiraEtapa/page.tsx">
"use client";

import React from "react";
import { ListaF } from "@/src/components/ui/(listas)/lista-funcionarios/lista";
import {
  useNovoProjetoTerceiraEtapa,
  normalizeText,
} from "@/src/hooks/useNovoProjetoTerceiraEtapa";
import ConfigurarSonarQube from "@/src/app/(sistema)/(projetos)/ConfigurarSonarQube/page";

export default function TerceiraEtapa() {
  const {
    usuarios,
    cargos,
    atuacoes,
    membersForList,
    isLoading,
    isLoadingFilters,
    loadError,
    filtersRef,
    isFiltersOpen,
    setIsFiltersOpen,
    searchQuery,
    setSearchQuery,
    filters,
    activeFiltersCount,
    handleFilterChange,
    handleClearFilters,
    selectedMemberIds,
    handleToggleMember,
    isSubmitting,
    submitError,
    handleVoltarParaEtapa2,
    handleCadastrar,
    mostrarTelaSonar,
    projetoCriadoSonar,
    handleFinalizarFluxoPosCadastro,
  } = useNovoProjetoTerceiraEtapa();

  if (mostrarTelaSonar) {
    return (
      <ConfigurarSonarQube
        projetoId={projetoCriadoSonar?.projetoId}
        projetoSonarId={projetoCriadoSonar?.projetoSonarId}
        projectKey={projetoCriadoSonar?.projectKey}
        sonarHostUrl={projetoCriadoSonar?.sonarHostUrl}
        onPular={handleFinalizarFluxoPosCadastro}
        onConcluir={handleFinalizarFluxoPosCadastro}
      />
    );
  }

  return (
    <>
      {/* Cabeçalho */}
      <header className="header-form">
        <h1>Cadastro de Projeto — Equipe e Finalização</h1>
      </header>

      {/* Pesquisa e filtros */}
      <div className="projetos-controls">
        {/* Pesquisa */}
        <div className="campo-form header-search">
          <img src="/icon/IPesquisa.svg" alt="" className="input-icon" />

          <input
            type="text"
            id="pesquisa"
            className="input"
            placeholder=" "
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <label htmlFor="pesquisa" className="label">
            Pesquise...
          </label>

          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery("")}
              aria-label="Limpar pesquisa"
            >
              ×
            </button>
          )}
        </div>

        {/* Menu de filtros */}
        <div ref={filtersRef} className="filter-wrapper">
          <button
            type="button"
            className="filter-toggle-btn"
            onClick={() => setIsFiltersOpen((prev) => !prev)}
            aria-expanded={isFiltersOpen}
            aria-controls="menu-filtros-funcionarios"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>

            <span>Filtros</span>

            {activeFiltersCount > 0 && (
              <span className="filter-badge">{activeFiltersCount}</span>
            )}

            <img
              src="/icon/IDown.svg"
              alt=""
              className={`button-icon filter-chevron ${isFiltersOpen ? "open" : ""
                }`}
            />
          </button>

          {/* Conteúdo do menu */}
          {isFiltersOpen && (
            <div
              id="menu-filtros-funcionarios"
              className="filters-dropdown"
              role="region"
              aria-label="Filtros de funcionários"
            >
              <div className="filters-dropdown-header">
                <span>Filtrar por</span>

                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    className="filters-clear-btn"
                    onClick={handleClearFilters}
                  >
                    Limpar
                  </button>
                )}
              </div>

              {/* Filtro de atuação */}
              <div className="campo-select">
                <select
                  className="select"
                  value={filters.affinity}
                  onChange={(e) => handleFilterChange("affinity", e.target.value)}
                  disabled={isLoadingFilters}
                >
                  <option value="" disabled hidden>
                    {isLoadingFilters ? "Carregando atuações..." : "Atuação"}
                  </option>

                  <option value="nenhum">Nenhum</option>

                  {atuacoes.map((item) => (
                    <option key={item.atuacaoId} value={String(item.atuacaoId)}>
                      {item.nomeAtuacao}
                    </option>
                  ))}
                </select>

                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>

              {/* Filtro de cargo */}
              <div className="campo-select">
                <select
                  className="select"
                  value={filters.role}
                  onChange={(e) => handleFilterChange("role", e.target.value)}
                  disabled={isLoadingFilters}
                >
                  <option value="" disabled hidden>
                    {isLoadingFilters ? "Carregando cargos..." : "Cargo"}
                  </option>

                  <option value="nenhum">Nenhum</option>

                  {cargos.map((item) => (
                    <option key={item.cargoId} value={String(item.cargoId)}>
                      {item.nomeCargo}
                    </option>
                  ))}
                </select>

                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>

              {/* Filtro de aptidão para ensinar */}
              <div className="campo-select">
                <select
                  className="select"
                  value={filters.canTeach}
                  onChange={(e) =>
                    handleFilterChange("canTeach", e.target.value)
                  }
                >
                  <option value="" disabled hidden>
                    Apto a Ensinar
                  </option>

                  <option value="nenhum">Nenhum</option>
                  <option value="sim">Sim</option>
                  <option value="nao">Não</option>
                </select>

                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lista de funcionários */}
      <section
        className="flex-1"
        style={{
          minHeight: 0,
          width: "100%",
          height: "100%",
          overflowY: "auto",
          scrollbarGutter: "stable",
          padding: "0.25rem 0.5rem 0.25rem 0.25rem",
        }}
      >
        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
            }}
          >
            <p>Carregando funcionários...</p>
          </div>
        ) : loadError ? (
          <p role="alert" style={{ color: "#f87171" }}>
            {loadError}
          </p>
        ) : usuarios.length === 0 ? (
          <p>Nenhum funcionário foi encontrado.</p>
        ) : (
          <ListaF
            members={membersForList}
            selectedMemberIds={selectedMemberIds}
            onToggleMember={handleToggleMember}
          />
        )}
      </section>

      {/* Erro */}
      {submitError && (
        <p
          role="alert"
          style={{
            color: "#f87171",
            fontSize: "0.875rem",
            marginTop: "0.5rem",
          }}
        >
          {submitError}
        </p>
      )}

      {/* Botões de navegação */}
      <div className="form-actions">
        <button
          type="button"
          onClick={handleVoltarParaEtapa2}
          disabled={isSubmitting}
          className="big-button-voltar"
        >
          Voltar
        </button>

        <button
          type="button"
          onClick={handleCadastrar}
          disabled={isSubmitting}
          className="big-button"
        >
          {isSubmitting ? "Cadastrando..." : "Cadastrar"}
        </button>
      </div>
    </>
  );
}
</file>

<file path="src/app/(sistema)/(projetos)/NovoProjeto/NP.module.css">
.formWrapper {
  min-height: 0;
  overflow-y: auto;
}

.equalRow {
  align-items: stretch;
}

.equalRow > section {
  height: 100%;
}

/* Alinha a base do título e a linha inferior com o padrão da sidebar */
.formWrapperHeader {
  display: flex;
  align-items: flex-end;
  padding-bottom: 0.5rem;
  margin-bottom: 1rem;
  border-bottom: 2px solid var(--preto);
}

.formWrapperHeader h1 {
  font-size: 3rem;
  line-height: 1;
  font-weight: 700;
  margin: 0;
}
</file>

<file path="src/app/(sistema)/(projetos)/NovoProjeto/page.tsx">
"use client";

import React from "react";
import {
  FolderKanban,
  CalendarClock,
  Link2,
  ChevronDown,
  Code2,
  Check,
  X,
  Search,
} from "lucide-react";
import CustomSelect from "@/src/components/ui/select/CustomSelect";
import { CustomDatePicker } from "@/src/components/ui/date/CustomDatePicker";
import styles from "./NP.module.css";
import { usePrimeiraEtapa } from "@/src/hooks/useNovoProjetoPrimeiraEtapa";

function GithubIcon({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function CadastroProjetos() {
  const {
    nome,
    setNome,
    tipo,
    setTipo,
    status,
    setStatus,
    linkRepositorio,
    setLinkRepositorio,
    prazo,
    setPrazo,
    selectedTechs,
    selectedTechObjects,
    opcoesTipos,
    opcoesStatus,
    carregandoDados,
    multiselectRef,
    isTechOpen,
    setIsTechOpen,
    techSearch,
    setTechSearch,
    filteredTechs,
    toggleTech,
    removeTech,
    limparTechs,
    handleSubmit,
    handleVoltar,
  } = usePrimeiraEtapa();

  return (
    <>
      <header className={`header-form ${styles.formWrapperHeader}`}>
        <h1>Novo Projeto</h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className={`container-25op form-card flex-1 panel-enter ${styles.formWrapper}`}
      >
        {/* Seção 1: Dados do Projeto */}
        <section className="form-section-card">
          <div className="form-section-header">
            <FolderKanban
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />
            <h3>Dados do Projeto</h3>
          </div>

          <div className="form-section-grid-2">
            <div className="form-group">
              <label htmlFor="nome" className="form-field-label">
                Nome <span className="required-mark">*</span>
              </label>
              <div className="input-with-icon">
                <FolderKanban
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />
                <input
                  id="nome"
                  type="text"
                  name="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="ex.: Sistema SkaL4ble"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="tipo" className="form-field-label">
                Tipo de Projeto <span className="required-mark">*</span>
              </label>
              <CustomSelect
                id="tipo"
                name="tipo"
                dropdownTitle={
                  carregandoDados ? "Carregando tipos..." : "Tipo de Projeto"
                }
                options={opcoesTipos}
                value={tipo}
                onChange={setTipo}
                required
              />
            </div>

            {/* Multiselect de Tecnologias */}
            <div className="form-group" style={{ gridColumn: "1 / -1" }}>
              <label
                id="tecnologias-label"
                className="form-field-label"
                onClick={() => setIsTechOpen((prev) => !prev)}
              >
                Tecnologias <span className="required-mark">*</span>
              </label>

              <div className="multiselect-wrapper" ref={multiselectRef}>
                <input
                  type="text"
                  name="tecnologias"
                  value={selectedTechs.join(", ")}
                  onChange={() => {}}
                  required
                  tabIndex={-1}
                  aria-hidden="true"
                  className="multiselect-hidden-validator"
                />

                <div
                  role="combobox"
                  aria-expanded={isTechOpen}
                  aria-labelledby="tecnologias-label"
                  tabIndex={0}
                  onClick={() => setIsTechOpen((prev) => !prev)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setIsTechOpen((prev) => !prev);
                    }
                  }}
                  className={`input-card multiselect-trigger ${
                    isTechOpen ? "is-open" : ""
                  }`}
                >
                  <div className="multiselect-values">
                    <Code2
                      size={16}
                      strokeWidth={2}
                      className="multiselect-leading-icon"
                    />

                    {selectedTechObjects.length === 0 ? (
                      <span className="multiselect-placeholder">
                        {carregandoDados
                          ? "Carregando tecnologias..."
                          : "Selecione as tecnologias (ex.: JavaScript, Python, Dockerfile...)"}
                      </span>
                    ) : (
                      <div className="multiselect-tags">
                        {selectedTechObjects.map((tech) => (
                          <span
                            key={tech.tecnologiaId}
                            className="multiselect-tag"
                          >
                            {tech.nomeTecnologia}
                            <button
                              type="button"
                              aria-label={`Remover ${tech.nomeTecnologia}`}
                              onClick={(e) => removeTech(tech.tecnologiaId, e)}
                              className="multiselect-tag-remove"
                            >
                              <X size={13} strokeWidth={2.6} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="multiselect-right-indicators">
                    {selectedTechs.length > 0 && (
                      <span className="filter-badge">
                        {selectedTechs.length}
                      </span>
                    )}
                    <ChevronDown
                      size={17}
                      strokeWidth={2.4}
                      className={`multiselect-chevron ${isTechOpen ? "rotate" : ""}`}
                    />
                  </div>
                </div>

                {isTechOpen && (
                  <div className="multiselect-dropdown">
                    <div className="filters-dropdown-header">
                      <span>Selecionar Tecnologias</span>
                      {selectedTechs.length > 0 && (
                        <button
                          type="button"
                          onClick={limparTechs}
                          className="filters-clear-btn"
                        >
                          Limpar tudo
                        </button>
                      )}
                    </div>

                    <div className="multiselect-search-box">
                      <Search size={15} strokeWidth={2.3} />
                      <input
                        type="text"
                        value={techSearch}
                        onChange={(e) => setTechSearch(e.target.value)}
                        placeholder="Filtrar tecnologia..."
                        className="multiselect-search-input"
                        autoFocus
                      />
                      {techSearch && (
                        <button
                          type="button"
                          aria-label="Limpar busca"
                          onClick={() => setTechSearch("")}
                          className="multiselect-search-clear"
                        >
                          <X size={14} strokeWidth={2.4} />
                        </button>
                      )}
                    </div>

                    <div className="multiselect-options" role="listbox">
                      {filteredTechs.length === 0 ? (
                        <p className="multiselect-empty">
                          Nenhuma tecnologia encontrada
                        </p>
                      ) : (
                        filteredTechs.map((tech) => {
                          const isSelected = selectedTechs.includes(
                            tech.tecnologiaId
                          );
                          return (
                            <button
                              key={tech.tecnologiaId}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => toggleTech(tech.tecnologiaId)}
                              className={`multiselect-option ${
                                isSelected ? "selected" : ""
                              }`}
                            >
                              <span className="multiselect-checkbox">
                                {isSelected && (
                                  <Check size={12} strokeWidth={3} />
                                )}
                              </span>
                              <span>{tech.nomeTecnologia}</span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Seção 2: Cronograma e Status + Repositório */}
        <div className={`form-sections-row ${styles.equalRow}`}>
          <section className="form-section-card">
            <div className="form-section-header">
              <CalendarClock
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>Cronograma e Status</h3>
            </div>

            <div className="form-section-grid-2">
              <div className="form-group">
                <label htmlFor="prazo" className="form-field-label">
                  Prazo <span className="required-mark">*</span>
                </label>
                <CustomDatePicker
                  id="prazo"
                  name="prazo"
                  value={prazo}
                  onChange={setPrazo}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="status" className="form-field-label">
                  Status <span className="required-mark">*</span>
                </label>
                <CustomSelect
                  id="status"
                  name="status"
                  dropdownTitle={
                    carregandoDados
                      ? "Carregando status..."
                      : "Status do Projeto"
                  }
                  options={opcoesStatus}
                  value={status}
                  onChange={setStatus}
                  required
                />
              </div>
            </div>
          </section>

          <section className="form-section-card">
            <div className="form-section-header">
              <GithubIcon size={18} className="form-section-icon" />
              <h3>Repositório</h3>
            </div>

            <div className="form-group">
              <label htmlFor="linkRepositorio" className="form-field-label">
                Link do repositório
              </label>
              <div className="input-with-icon">
                <Link2
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />
                <input
                  id="linkRepositorio"
                  type="url"
                  name="linkRepositorio"
                  value={linkRepositorio}
                  onChange={(e) => setLinkRepositorio(e.target.value)}
                  placeholder="https://github.com/usuario/repositorio"
                  className="input-card has-icon"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Rodapé de Ações */}
        <div className="form-actions-start">
          <button
            type="button"
            onClick={handleVoltar}
            className="big-button-voltar"
          >
            Voltar
          </button>
          <button type="submit" className="big-button">
            Avançar
          </button>
        </div>
      </form>
    </>
  );
}
</file>

<file path="src/app/(sistema)/(treinamento)/TrilhaFuncionario/page.tsx">
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import styles from './trilha.module.css';
import type {
  EloId,
  GameficacaoFuncionario,
  RecomendacaoGameficacao,
  TipoTicketGameficacao,
  UsuarioResumoTrilha,
} from '@/src/@types/gameficacao';
import {
  obterGameficacaoPorFuncionario,
  obterUsuarioTrilha,
} from '@/src/services/api/gameficacaoService';

type ModoTrilha = 'geral' | 'backend' | 'frontend';

interface DivisaoElo {
  id: EloId;
  nome: string;
  icone: string;
  recompensa: string;
  descricaoRecompensa: string;
  requisito: string;
  nivelMinimo: number;
}

const ICONES_ELO: Record<EloId, string> = {
  bronze: '/icon/badges/Bronze.svg',
  prata: '/icon/badges/Prata.svg',
  ouro: '/icon/badges/Ouro.svg',
  platina: '/icon/badges/Platina.svg',
};

const DIVISOES: DivisaoElo[] = [
  {
    id: 'bronze',
    nome: 'Bronze',
    icone: ICONES_ELO.bronze,
    recompensa: 'Kit Boas-Vindas',
    descricaoRecompensa: 'Acesso completo à trilha técnica e badge inicial no perfil.',
    requisito: 'Níveis 1–2 (0 a 249 XP)',
    nivelMinimo: 1,
  },
  {
    id: 'prata',
    nome: 'Prata',
    icone: ICONES_ELO.prata,
    recompensa: 'Vale Livro ou Curso',
    descricaoRecompensa: 'Auxílio de até R$ 150 em livros técnicos ou cursos da stack.',
    requisito: 'Níveis 3–5 (250 a 1.399 XP)',
    nivelMinimo: 3,
  },
  {
    id: 'ouro',
    nome: 'Ouro',
    icone: ICONES_ELO.ouro,
    recompensa: 'Upgrade de Setup',
    descricaoRecompensa: 'Periférico ergonômico ou acessório para estação de trabalho.',
    requisito: 'Níveis 6–8 (1.400 a 4.199 XP)',
    nivelMinimo: 6,
  },
  {
    id: 'platina',
    nome: 'Platina',
    icone: ICONES_ELO.platina,
    recompensa: 'Day Off + Certificação',
    descricaoRecompensa: '1 dia de folga remunerada e custeio de certificação oficial.',
    requisito: 'Níveis 9–10 (4.200+ XP • Máx. 6.000 XP)',
    nivelMinimo: 9,
  },
];

function resolverEloEProgresso(
  nivel: number,
  experiencia: number
): { eloId: EloId; progressoNoElo: number } {
  const xp = Math.max(0, experiencia);

  if (nivel >= 10 || xp >= 6000) {
    return { eloId: 'platina', progressoNoElo: 100 };
  }

  if (nivel >= 9 || xp >= 4200) {
    const progresso = Math.min(
      100,
      Math.max(0, Math.round(((xp - 4200) / (6000 - 4200)) * 100))
    );
    return { eloId: 'platina', progressoNoElo: progresso };
  }

  if (nivel >= 6 || xp >= 1400) {
    const progresso = Math.min(
      100,
      Math.max(0, Math.round(((xp - 1400) / (4200 - 1400)) * 100))
    );
    return { eloId: 'ouro', progressoNoElo: progresso };
  }

  if (nivel >= 3 || xp >= 250) {
    const progresso = Math.min(
      100,
      Math.max(0, Math.round(((xp - 250) / (1400 - 250)) * 100))
    );
    return { eloId: 'prata', progressoNoElo: progresso };
  }

  const progresso = Math.min(
    100,
    Math.max(0, Math.round((xp / 250) * 100))
  );
  return { eloId: 'bronze', progressoNoElo: progresso };
}

const TRILHAS_FIXAS: { id: ModoTrilha; label: string }[] = [
  { id: 'geral', label: 'Trilha Geral' },
  { id: 'backend', label: 'Back-End' },
  { id: 'frontend', label: 'Front-End' },
];

function normalizarTexto(texto?: string | null): string {
  return (texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function encontrarTipoCorrespondente(
  tiposTicket: TipoTicketGameficacao[],
  chave: Exclude<ModoTrilha, 'geral'>
): TipoTicketGameficacao | null {
  if (chave === 'backend') {
    return (
      tiposTicket.find((t) => {
        const n = normalizarTexto(t.nomeTipoTicket);
        return n === 'backend' || n === 'back-end' || n.includes('back');
      }) ?? null
    );
  }

  return (
    tiposTicket.find((t) => {
      const n = normalizarTexto(t.nomeTipoTicket);
      return n === 'frontend' || n === 'front-end' || n.includes('front');
    }) ?? null
  );
}

export default function TrilhaFuncionarioPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const usuarioId = useMemo(() => {
    const paramId =
      (typeof params?.id === 'string' && params.id) ||
      (typeof params?.usuarioId === 'string' && params.usuarioId) ||
      null;

    const queryId =
      searchParams.get('usuarioId') || searchParams.get('id') || null;

    return paramId || queryId || '';
  }, [params, searchParams]);

  const [gameficacao, setGameficacao] = useState<GameficacaoFuncionario | null>(null);
  const [usuario, setUsuario] = useState<UsuarioResumoTrilha | null>(null);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  const [trilhaAtiva, setTrilhaAtiva] = useState<ModoTrilha>('geral');
  const [eloSelecionadoId, setEloSelecionadoId] = useState<EloId>('bronze');
  const [modalAberto, setModalAberto] = useState<boolean>(false);

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      if (!usuarioId) {
        if (ativo) {
          setErro('Informe o ID do funcionário na rota ou query (?usuarioId=...).');
          setCarregando(false);
        }
        return;
      }

      setCarregando(true);
      setErro(null);

      try {
        const [dadosGameficacao, dadosUsuario] = await Promise.all([
          obterGameficacaoPorFuncionario(usuarioId),
          obterUsuarioTrilha(usuarioId).catch(() => null),
        ]);

        if (!ativo) return;

        setGameficacao(dadosGameficacao);
        setUsuario(dadosUsuario);
        setTrilhaAtiva('geral');

        const { eloId } = resolverEloEProgresso(
          dadosGameficacao.nivelGeral,
          dadosGameficacao.experienciaTotal
        );
        setEloSelecionadoId(eloId);
      } catch (err: unknown) {
        if (!ativo) return;
        const mensagem =
          err instanceof Error
            ? err.message
            : 'Não foi possível carregar os dados de gameficação do funcionário.';
        setErro(mensagem);
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, [usuarioId]);

  const tiposTicket = gameficacao?.tiposTicket ?? [];
  const recomendacoes = gameficacao?.recomendacoes ?? [];

  const trilhaAtualInfo = useMemo(() => {
    const aba = TRILHAS_FIXAS.find((t) => t.id === trilhaAtiva) ?? TRILHAS_FIXAS[0];

    if (!gameficacao || trilhaAtiva === 'geral') {
      return {
        id: 'geral' as ModoTrilha,
        titulo: aba.label,
        nivel: gameficacao?.nivelGeral ?? 1,
        experiencia: gameficacao?.experienciaTotal ?? 0,
        afinidadeMedia: null as number | null,
        numeroAtribuicoes: null as number | null,
        tipoTicketId: null as number | null,
      };
    }

    const tipoMatch = encontrarTipoCorrespondente(tiposTicket, trilhaAtiva);

    if (tipoMatch) {
      return {
        id: trilhaAtiva,
        titulo: `Trilha ${tipoMatch.nomeTipoTicket}`,
        nivel: tipoMatch.nivelTipoTicket,
        experiencia: tipoMatch.experienciaTipoTicket,
        afinidadeMedia: tipoMatch.afinidadeMedia,
        numeroAtribuicoes: tipoMatch.numeroAtribuicoes,
        tipoTicketId: tipoMatch.tipoTicketId,
      };
    }

    return {
      id: trilhaAtiva,
      titulo: `Trilha ${aba.label}`,
      nivel: 1,
      experiencia: 0,
      afinidadeMedia: null as number | null,
      numeroAtribuicoes: 0,
      tipoTicketId: null as number | null,
    };
  }, [trilhaAtiva, gameficacao, tiposTicket]);

  const recomendacoesFiltradas: RecomendacaoGameficacao[] = useMemo(() => {
    if (trilhaAtualInfo.tipoTicketId !== null) {
      return recomendacoes.filter(
        (rec) => rec.tipoTicketId === trilhaAtualInfo.tipoTicketId
      );
    }

    if (trilhaAtiva !== 'geral') {
      return recomendacoes.filter((rec) =>
        normalizarTexto(rec.nomeTipoTicket).includes(trilhaAtiva)
      );
    }

    return recomendacoes;
  }, [recomendacoes, trilhaAtualInfo.tipoTicketId, trilhaAtiva]);

  const { eloId: eloAtualId, progressoNoElo: progressoNoEloAtual } = useMemo(
    () =>
      resolverEloEProgresso(
        trilhaAtualInfo.nivel,
        trilhaAtualInfo.experiencia
      ),
    [trilhaAtualInfo.nivel, trilhaAtualInfo.experiencia]
  );

  useEffect(() => {
    setEloSelecionadoId(eloAtualId);
  }, [eloAtualId, trilhaAtiva]);

  const nomeExibicao = usuario?.nomeUsuario || 'Funcionário';

  const indiceEloAtual = useMemo(
    () => DIVISOES.findIndex((d) => d.id === eloAtualId),
    [eloAtualId]
  );

  const eloAtual = DIVISOES[indiceEloAtual] ?? DIVISOES[0];
  const proximoElo = DIVISOES[indiceEloAtual + 1] ?? null;

  const eloSelecionado = useMemo(
    () => DIVISOES.find((d) => d.id === eloSelecionadoId) ?? eloAtual,
    [eloSelecionadoId, eloAtual]
  );

  const percentualBarra = useMemo(() => {
    const total = DIVISOES.length;
    if (total === 0 || indiceEloAtual < 0) return 0;

    const passoColuna = 100 / total;
    const centroAtual = passoColuna * indiceEloAtual + passoColuna / 2;

    if (!proximoElo) {
      return 100;
    }

    const avanco =
      (Math.min(100, Math.max(0, progressoNoEloAtual)) / 100) * passoColuna;
    return centroAtual + avanco;
  }, [indiceEloAtual, proximoElo, progressoNoEloAtual]);

  const indiceSelecionado = DIVISOES.findIndex((d) => d.id === eloSelecionado.id);
  const eloSelecionadoAlcancado = indiceSelecionado <= indiceEloAtual;

  if (carregando) {
    return (
      <div className={styles.pageWrapper}>
        <header className='header-projetos'>
          <h1>Carregando trilha...</h1>
        </header>
      </div>
    );
  }

  if (erro || !gameficacao) {
    return (
      <div className={styles.pageWrapper}>
        <header className='header-projetos'>
          <h1>Trilha de {nomeExibicao}</h1>
        </header>
        <section className={`container-25op ${styles.eloContainer}`}>
          <p>{erro ?? 'Nenhum dado de gameficação encontrado para este funcionário.'}</p>
        </section>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <header className='header-projetos'>
        <h1>
          {trilhaAtualInfo.titulo} de {nomeExibicao}
        </h1>
      </header>

      <div className={styles.trilhasBar}>
        {TRILHAS_FIXAS.map((trilha) => {
          const ativa = trilha.id === trilhaAtiva;
          return (
            <button
              key={trilha.id}
              type='button'
              onClick={() => setTrilhaAtiva(trilha.id)}
              className={`${styles.trilhaTabBtn} ${ativa ? styles.trilhaTabActive : ''}`}
            >
              {trilha.label}
            </button>
          );
        })}
      </div>

      <section className={`container-25op ${styles.eloContainer} panel-enter`}>
        <div className={styles.topRow}>
          <div className={styles.eloSummary}>
            <p className={styles.eloGreeting}>
              {nomeExibicao}, o elo atual em {trilhaAtualInfo.titulo} é:
            </p>

            <div className={styles.currentEloShowcase}>
              <img
                src={eloAtual.icone}
                alt={`Elo ${eloAtual.nome}`}
                className={styles.currentEloImg}
              />
              <span className={styles.eloBigName}>{eloAtual.nome}</span>
            </div>

            <p className={styles.eloNextHint}>
              {proximoElo ? (
                <>
                  <strong>{progressoNoEloAtual}% concluído</strong> rumo à divisão{' '}
                  <strong>{proximoElo.nome}</strong>.
                </>
              ) : (
                <strong>Elo máximo desta trilha alcançado!</strong>
              )}
            </p>
          </div>

          <aside className={styles.selectedRewardCard}>
            <div className={styles.selectedCardHeader}>
              <span className={styles.selectedTag}>Divisão {eloSelecionado.nome}</span>

              {eloSelecionadoAlcancado ? (
                <span className={styles.statusDoneText}>Divisão alcançada ✓</span>
              ) : (
                <span className={styles.statusLockedBadge}>Divisão bloqueada</span>
              )}
            </div>

            <div className={styles.selectedCardBody}>
              <h2 className={styles.selectedRewardTitle}>{eloSelecionado.recompensa}</h2>
              <p className={styles.selectedRewardDesc}>
                {eloSelecionado.descricaoRecompensa}
              </p>
            </div>

            <div className={styles.selectedCardFooter}>
              <strong>Requisito:</strong>
              <span>{eloSelecionado.requisito}</span>
            </div>
          </aside>
        </div>

        <div className={styles.trackArea}>
          <div className={styles.trackHeaderRow}>
            <h2 className={styles.trackHeading}>
              Nível {trilhaAtualInfo.nivel} • {trilhaAtualInfo.experiencia} XP
              {trilhaAtualInfo.afinidadeMedia !== null
                ? ` • Afinidade ${trilhaAtualInfo.afinidadeMedia}%`
                : ''}
            </h2>

            <button
              type='button'
              onClick={() => setModalAberto(true)}
              className={styles.modalTriggerBtn}
            >
              Ver progresso e recomendações
            </button>
          </div>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${Math.min(100, Math.max(0, percentualBarra))}%` }}
            />

            <div className={styles.milestonesOverlay} aria-hidden='true'>
              {DIVISOES.map((divisao, index) => {
                const alcancado = index <= indiceEloAtual;
                const atual = divisao.id === eloAtual.id;

                return (
                  <div key={divisao.id} className={styles.dotCell}>
                    <span
                      className={`${styles.milestoneIndicator} ${
                        atual
                          ? styles.dotCurrent
                          : alcancado
                          ? styles.dotUnlocked
                          : styles.dotLocked
                      }`}
                    >
                      {atual ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='currentColor'
                          className={styles.currentPinIcon}
                        >
                          <path d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z' />
                        </svg>
                      ) : alcancado ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='3'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          className={styles.checkIcon}
                        >
                          <polyline points='20 6 9 17 4 12' />
                        </svg>
                      ) : (
                        <svg
                          viewBox='0 0 24 24'
                          fill='currentColor'
                          className={styles.lockIcon}
                        >
                          <path d='M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z' />
                        </svg>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.milestonesLabelsGrid}>
            {DIVISOES.map((divisao, index) => {
              const alcancado = index <= indiceEloAtual;
              const selecionado = divisao.id === eloSelecionado.id;

              return (
                <button
                  key={divisao.id}
                  type='button'
                  onClick={() => setEloSelecionadoId(divisao.id)}
                  className={`${styles.milestoneItem} ${
                    alcancado ? styles.itemUnlocked : styles.itemLocked
                  } ${selecionado ? styles.itemSelected : ''}`}
                >
                  <span className={styles.eloTierTitle}>{divisao.nome}</span>

                  <img
                    src={divisao.icone}
                    alt={divisao.nome}
                    className={styles.eloEmblemImg}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {modalAberto && (
        <div
          className={styles.modalBackdrop}
          role='dialog'
          aria-modal='true'
          aria-labelledby='titulo-modal-trilha'
          onClick={() => setModalAberto(false)}
        >
          <div
            className={styles.modalCard}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <h2 id='titulo-modal-trilha' className={styles.modalTitle}>
                Detalhes da Trilha • {nomeExibicao}
              </h2>
              <button
                type='button'
                onClick={() => setModalAberto(false)}
                className={styles.modalCloseBtn}
                aria-label='Fechar modal'
              >
                ×
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.modalSection}>
                <h3 className={styles.modalSubtitle}>Progresso por Tipo de Ticket</h3>
                <ul className={styles.modalList}>
                  {tiposTicket.map((tipo) => (
                    <li key={tipo.tipoTicketId} className={styles.modalListItem}>
                      <strong>{tipo.nomeTipoTicket}</strong> — Nível {tipo.nivelTipoTicket} •{' '}
                      {tipo.experienciaTipoTicket} XP • Afinidade {tipo.afinidadeMedia}% •{' '}
                      {tipo.numeroAtribuicoes} atribuições
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.modalSection}>
                <h3 className={styles.modalSubtitle}>Recomendações da Trilha</h3>
                {recomendacoesFiltradas.length === 0 ? (
                  <p className={styles.modalEmptyText}>
                    Nenhuma recomendação pendente para esta trilha no momento.
                  </p>
                ) : (
                  <ul className={styles.modalList}>
                    {recomendacoesFiltradas.map((rec, index) => (
                      <li
                        key={`${rec.tipoTicketId}-${index}`}
                        className={styles.modalListItem}
                      >
                        <div>
                          <strong>{rec.nomeTipoTicket}</strong> — Nível atual{' '}
                          {rec.nivelAtual} • {rec.quantidadeTicketsRelacionados} ticket(s) em{' '}
                          {rec.quantidadeProjetosRelacionados} projeto(s) • Demanda:{' '}
                          {rec.pontuacaoDemanda}
                        </div>

                        {Array.isArray(rec.trilhas) && rec.trilhas.length > 0 && (
                          <ul>
                            {rec.trilhas.map((trilha) => (
                              <li key={trilha.trilhaTreinamentoId}>
                                <strong>{trilha.nomeTrilha}</strong> (Nível {trilha.nivel})
                                {trilha.descricao ? ` — ${trilha.descricao}` : ''}
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
</file>

<file path="src/app/(sistema)/(treinamento)/TrilhaFuncionario/trilha.module.css">
.pageWrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-style: normal;
  color: var(--preto);
}

.pageWrapper h1,
.pageWrapper h2,
.pageWrapper h3 {
  font-style: normal;
}

/* Seletor de Trilhas */
.trilhasBar {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-wrap: wrap;
  margin-bottom: 0.85rem;
}

.trilhaTabBtn {
  border: 1.5px solid rgba(57, 12, 136, 0.35);
  background-color: rgba(255, 253, 244, 0.72);
  color: var(--roxo-escuro1);
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: 0.92rem;
  padding: 0.45rem 1.05rem;
  border-radius: 999px;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, transform 0.15s ease;
}

.trilhaTabBtn:hover {
  background-color: rgba(229, 220, 249, 0.9);
}

.trilhaTabActive {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  border-color: var(--roxo-escuro1);
}

.trilhaTabActive:hover {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
}

.eloContainer.eloContainer {
  width: 100%;
  flex: 1;
  min-height: 0;
  padding: clamp(1.5rem, 3.4vh, 2.85rem) clamp(1.75rem, 3vw, 2.75rem);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: clamp(2.1rem, 5vh, 3.8rem);
  overflow-y: auto;
  box-sizing: border-box;
}

/* ==========================================
   Linha Superior: Elo Atual + Card de Detalhe
   ========================================== */
.topRow {
  width: 100%;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: clamp(1.5rem, 2.5vw, 2.5rem);
}

.eloSummary {
  flex: 0 0 auto;
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.4rem;
}

.eloGreeting {
  margin: 0;
  font-size: 1.12rem;
  font-weight: 700;
  color: rgba(17, 14, 0, 0.8);
}

.currentEloShowcase {
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.9rem;
  margin: 0.1rem 0;
}

.currentEloImg {
  width: 92px;
  height: 108px;
  object-fit: contain;
  filter: drop-shadow(0 4px 10px rgba(57, 12, 136, 0.22));
}

.eloBigName {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 3.75rem;
  font-weight: 800;
  font-style: normal;
  line-height: 1;
  color: var(--roxo-escuro1);
}

.eloNextHint {
  margin: 0.15rem 0 0;
  font-size: 1.04rem;
  color: var(--roxo-escuro2);
}

/* Card de Detalhes da Divisão Selecionada */
.selectedRewardCard {
  flex: 1;
  min-width: 0;
  min-height: clamp(166px, 18vh, 195px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.65rem;
  padding: clamp(1.1rem, 2vh, 1.45rem) clamp(1.35rem, 2vw, 1.75rem);
  background-color: rgba(255, 253, 244, 0.68);
  border: 1.5px solid rgba(57, 12, 136, 0.24);
  border-radius: var(--borda-menor);
  box-sizing: border-box;
}

.selectedCardHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.selectedTag {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  font-weight: 700;
  font-size: 0.82rem;
  padding: 0.24rem 0.75rem;
  border-radius: 999px;
}

.statusDoneText {
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--roxo-escuro1);
}

.statusLockedBadge {
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--roxo-escuro2);
  background-color: rgba(229, 220, 249, 0.85);
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
}

.selectedCardBody {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.selectedRewardTitle {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.25rem;
  font-weight: 800;
  color: var(--preto);
  line-height: 1.2;
}

.selectedRewardDesc {
  margin: 0;
  font-size: 0.96rem;
  line-height: 1.38;
  color: rgba(17, 14, 0, 0.85);
}

.selectedCardFooter {
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(57, 12, 136, 0.14);
  font-size: 0.9rem;
  color: var(--roxo-escuro2);
}

.selectedCardFooter strong {
  color: var(--roxo-escuro1);
}

/* ==========================================
   Badges: seleção apenas com contorno roxo + scale
   ========================================== */
.milestonesLabelsGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: start;
  gap: 1rem;
  width: 100%;
  margin-top: 1.25rem;
}

button.milestoneItem,
button.milestoneItem:hover,
button.milestoneItem:focus,
button.milestoneItem:focus-visible,
button.milestoneItem:active {
  all: unset;
  box-sizing: border-box;
  justify-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: clamp(0.6rem, 1.1vh, 0.9rem);
  padding: 0.25rem 0.5rem;
  background: transparent;
  background-color: transparent;
  border: none;
  box-shadow: none;
  border-radius: 0;
  cursor: pointer;
  transition: transform 0.2s ease;
}

button.milestoneItem:hover .eloEmblemImg {
  transform: scale(1.06);
}

button.itemSelected .eloEmblemImg {
  transform: scale(1.1);
  filter:
    drop-shadow(2px 0 0 var(--roxo-escuro1))
    drop-shadow(-2px 0 0 var(--roxo-escuro1))
    drop-shadow(0 2px 0 var(--roxo-escuro1))
    drop-shadow(0 -2px 0 var(--roxo-escuro1))
    drop-shadow(0 0 10px rgba(57, 12, 136, 0.45));
}

button.itemSelected .eloTierTitle {
  color: var(--roxo-escuro1);
  text-decoration: underline;
  text-underline-offset: 4px;
}

/* ==========================================
   Trilha Horizontal (4 Divisões)
   ========================================== */
.trackArea {
  display: flex;
  flex-direction: column;
  gap: clamp(1rem, 2vh, 1.5rem);
  width: 100%;
}

.trackHeaderRow {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.trackHeading {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.2rem;
  font-weight: 800;
  color: var(--roxo-escuro1);
}

.modalTriggerBtn {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  border: none;
  border-radius: var(--borda-menor);
  padding: 0.5rem 1rem;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: 0.9rem;
  cursor: pointer;
  transition: opacity 0.2s ease, transform 0.15s ease;
}

.modalTriggerBtn:hover {
  opacity: 0.92;
  transform: translateY(-1px);
}

.progressTrack {
  position: relative;
  width: 100%;
  height: 24px;
  background-color: rgba(229, 220, 249, 0.75);
  border: 1.5px solid rgba(57, 12, 136, 0.25);
  border-radius: 999px;
}

.progressFill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(
    90deg,
    var(--roxo-escuro1) 0%,
    var(--roxo-escuro3) 72%,
    #b82562 100%
  );
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Indicadores visuais maiores por natureza e não selecionáveis */
.milestonesOverlay {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
  pointer-events: none;
}

.dotCell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.milestoneIndicator {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--branco);
  border: 2.5px solid var(--roxo-escuro1);
  box-shadow: 0 2px 6px rgba(17, 14, 0, 0.16);
}

.dotUnlocked {
  background-color: var(--branco);
  color: var(--roxo-escuro1);
}

.checkIcon {
  width: 18px;
  height: 18px;
}

.dotCurrent {
  background-color: var(--branco);
  border: 2.5px solid var(--roxo-escuro1);
  color: var(--roxo-escuro1);
}

.currentPinIcon {
  width: 20px;
  height: 20px;
}

.dotLocked {
  background-color: var(--roxo-claro3);
  border-color: var(--roxo-claro1);
  color: var(--roxo-escuro2);
}

.lockIcon {
  width: 17px;
  height: 17px;
}

/* ==========================================
   Badges: seleção apenas com contorno roxo + scale
   ========================================== */
.milestonesLabelsGrid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: start;
  gap: 1rem;
  width: 100%;
  margin-top: 1.25rem;
}

.milestoneItem {
  all: unset;
  box-sizing: border-box;
  justify-self: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: clamp(0.6rem, 1.1vh, 0.9rem);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.milestoneItem:hover .eloEmblemImg {
  transform: scale(1.06);
}

.itemSelected .eloEmblemImg {
  transform: scale(1.1);
  filter:
    drop-shadow(2px 0 0 var(--roxo-escuro1))
    drop-shadow(-2px 0 0 var(--roxo-escuro1))
    drop-shadow(0 2px 0 var(--roxo-escuro1))
    drop-shadow(0 -2px 0 var(--roxo-escuro1))
    drop-shadow(0 0 10px rgba(57, 12, 136, 0.45));
}

.itemSelected .eloTierTitle {
  color: var(--roxo-escuro1);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.eloTierTitle {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 800;
  font-style: normal;
  font-size: 1.45rem;
  color: var(--roxo-escuro1);
}

.eloEmblemImg {
  width: 120px;
  height: 140px;
  object-fit: contain;
  filter: drop-shadow(0 4px 10px rgba(17, 14, 0, 0.2));
  transition: transform 0.22s ease, filter 0.22s ease;
}

.itemLocked .eloEmblemImg {
  opacity: 0.5;
  filter: grayscale(0.5) drop-shadow(0 2px 4px rgba(17, 14, 0, 0.1));
}

.itemLocked .eloTierTitle {
  opacity: 0.7;
}

/* ==========================================
   Modal de Progresso e Recomendações
   ========================================== */
.modalBackdrop {
  position: fixed;
  inset: 0;
  z-index: 999;
  background-color: rgba(17, 14, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.modalCard {
  width: 100%;
  max-width: 720px;
  max-height: 85vh;
  overflow-y: auto;
  background-color: var(--branco);
  border: 2px solid var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  padding: 1.5rem 1.75rem;
  box-shadow: 0 16px 40px rgba(17, 14, 0, 0.3);
  color: var(--preto);
}

.modalHeader {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-bottom: 0.85rem;
  border-bottom: 1px solid rgba(57, 12, 136, 0.18);
}

.modalTitle {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.35rem;
  font-weight: 800;
  color: var(--roxo-escuro1);
}

.modalCloseBtn {
  background: transparent;
  border: 1.5px solid rgba(57, 12, 136, 0.3);
  color: var(--roxo-escuro1);
  width: 34px;
  height: 34px;
  border-radius: 50%;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.modalCloseBtn:hover {
  background-color: rgba(229, 220, 249, 0.7);
}

.modalBody {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
  padding-top: 1.1rem;
}

.modalSection {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.modalSubtitle {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.08rem;
  font-weight: 800;
  color: var(--roxo-escuro1);
}

.modalList {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.modalListItem {
  font-size: 0.96rem;
  line-height: 1.4;
}

.modalEmptyText {
  margin: 0;
  font-size: 0.95rem;
  color: var(--roxo-escuro2);
}

@media (max-width: 960px) {
  .topRow {
    flex-direction: column;
  }
}
</file>

<file path="src/app/(sistema)/to-do/page.tsx">
'use client';

import React, { useEffect, useState } from 'react';
import styles from './to-do.module.css';
import Ticket, { PrioridadeTicket, StatusTicket } from '@/src/components/ui/ticket/ticket';
import { ticketService } from '@/src/services/api/ticketService';
import { TicketResponse } from '@/src/@types/ticket';

interface ItemTicket {
  id: string;
  titulo: string;
  descricao: string;
  status: StatusTicket;
  prioridade: PrioridadeTicket;
  categoria?: string;
  prazo?: string;
  responsavel: string;
  fotoResponsavel?: string;
}

// Converte o número de prioridade vindo da API para o texto usado no card
const MAPA_PRIORIDADE: Record<number, PrioridadeTicket> = {
  1: 'Baixa',
  2: 'Média',
  3: 'Alta',
};

// Converte o texto da prioridade na tela para o número esperado pela API
const MAPA_PRIORIDADE_PARA_ID: Record<PrioridadeTicket, number> = {
  Baixa: 1,
  Média: 2,
  Alta: 3,
};

const PROXIMA_PRIORIDADE: Record<PrioridadeTicket, PrioridadeTicket> = {
  Baixa: 'Média',
  Média: 'Alta',
  Alta: 'Baixa',
};

// Converte o statusTicketId do banco para o nome da coluna na tela
const MAPA_ID_PARA_STATUS: Record<number, StatusTicket> = {
  1: 'Concluídos',
  2: 'Em Andamento',
  3: 'Pendentes',
  4: 'Transferência',
};

// Converte o nome da coluna na tela para o statusTicketId esperado no PATCH da API
const MAPA_STATUS_PARA_ID: Record<StatusTicket, number> = {
  'Concluídos': 1,
  'Em Andamento': 2,
  'Pendentes': 3,
  'Transferência': 4,
};

// Aceita URL, data URI ou base64 puro; ajuste conforme o que o back realmente devolve
const resolverFoto = (imagem?: string | null) => {
  if (!imagem) return undefined;
  if (/^(https?:|data:|\/)/.test(imagem)) return imagem;
  return `data:image/png;base64,${imagem}`;
};

export default function ToDoPage() {
  const [filtro, setFiltro] = useState<'tickets' | 'todos'>('todos');
  const [ticketArrastadoId, setTicketArrastadoId] = useState<string | null>(null);
  const [colunaEmFoco, setColunaEmFoco] = useState<StatusTicket | null>(null);
  const [tickets, setTickets] = useState<ItemTicket[]>([]);

  // Guarda a resposta completa da API por ticket, necessária para montar o PUT sem sobrescrever campos
  const [ticketsApi, setTicketsApi] = useState<Record<string, TicketResponse>>({});

  const [projetoAtualId, setProjetoAtualId] = useState<string | null>(null);

  // IDs (usuarioId) dos membros do projeto atual. null = lista ainda não disponível, então não filtra por membro.
  // Quando houver o endpoint de membros, troque por: const [membrosProjeto, setMembrosProjeto] = ...
  const [membrosProjeto] = useState<Set<string> | null>(null);

  // Busca os tickets reais do banco ao abrir a tela
  useEffect(() => {
    const carregarTickets = async () => {
      try {
        const dados = await ticketService.listarTickets();

        const ticketsFormatados: ItemTicket[] = dados.map((item: TicketResponse) => ({
          id: String(item.ticketId),
          titulo: item.nomeTicket,
          descricao: '',
          status: MAPA_ID_PARA_STATUS[item.statusTicketId] ?? 'Pendentes',
          prioridade: MAPA_PRIORIDADE[item.prioridade] ?? 'Média',
          prazo: item.dataPrazo ?? undefined,
          responsavel: item.nomeUsuarioResponsavel,
          fotoResponsavel: resolverFoto(
            item.colaboradores?.find((c) => c.usuarioId === item.usuarioResponsavel)?.imagemUsuario
          ),
        }));

        setTickets(ticketsFormatados);
        setTicketsApi(
          Object.fromEntries(
            dados.map((item: TicketResponse) => [String(item.ticketId), item])
          )
        );

        // Provisório: usa o projeto do primeiro ticket até o "Trocar Projeto" estar ligado
        setProjetoAtualId((atual) => atual ?? dados[0]?.projetoId ?? null);
      } catch (erro) {
        console.error('Erro ao carregar tickets:', erro);
      }
    };

    carregarTickets();
  }, []);

  // Centraliza a atualização visual na tela e a chamada PATCH para salvar no banco
  const atualizarStatusTicket = async (id: string, novoStatus: StatusTicket) => {
    const ticketAtual = tickets.find((t) => t.id === id);

    // Mesmo status (ex.: soltar o card na própria coluna): evita PATCH desnecessário e o erro 400
    if (!ticketAtual || ticketAtual.status === novoStatus) return;

    const statusAnterior = ticketAtual.status;

    // Atualiza na tela imediatamente para resposta rápida
    setTickets((listaAtual) =>
      listaAtual.map((ticket) =>
        ticket.id === id ? { ...ticket, status: novoStatus } : ticket
      )
    );

    try {
      const statusTicketId = MAPA_STATUS_PARA_ID[novoStatus];
      await ticketService.mudarStatusTicket(Number(id), statusTicketId);
    } catch (erro) {
      console.error('Erro ao salvar status no banco:', erro);

      // Se a API falhar, volta o card para a coluna anterior para não dessincronizar
      setTickets((listaAtual) =>
        listaAtual.map((ticket) =>
          ticket.id === id ? { ...ticket, status: statusAnterior } : ticket
        )
      );
    }
  };

  // Funções de Drag and Drop
  const iniciarArrasto = (id: string) => {
    setTicketArrastadoId(id);
  };

  const permitirSoltar = (e: React.DragEvent<HTMLDivElement>, statusColuna: StatusTicket) => {
    e.preventDefault();
    if (colunaEmFoco !== statusColuna) {
      setColunaEmFoco(statusColuna);
    }
  };

  const soltarNaColuna = (statusDestino: StatusTicket) => {
    if (!ticketArrastadoId) return;

    atualizarStatusTicket(ticketArrastadoId, statusDestino);

    setTicketArrastadoId(null);
    setColunaEmFoco(null);
  };

  // Alterna a prioridade na tela e persiste no banco (PUT /api/Ticket/{id}), com rollback em caso de erro
  const alternarPrioridade = async (idDoTicket: string) => {
    const ticketAtual = tickets.find((t) => t.id === idDoTicket);
    const original = ticketsApi[idDoTicket];
    if (!ticketAtual || !original) return;

    const prioridadeAnterior = ticketAtual.prioridade;
    const novaPrioridade = PROXIMA_PRIORIDADE[prioridadeAnterior];

    // Atualiza na tela imediatamente
    setTickets((listaAtual) =>
      listaAtual.map((t) =>
        t.id === idDoTicket ? { ...t, prioridade: novaPrioridade } : t
      )
    );

    try {
      await ticketService.atualizarTicket(Number(idDoTicket), {
        nomeTicket: original.nomeTicket,
        prioridade: MAPA_PRIORIDADE_PARA_ID[novaPrioridade],
        dataCriacao: original.dataCriacao,
        dataPrazo: original.dataPrazo,
        dataEntrega: original.dataEntrega,
        ativo: original.ativo,
        usuarioResponsavel: original.usuarioResponsavel,
        projetoId: original.projetoId,
        tipoTicketId: original.tipoTicketId,
        // Usa o status atual da tela (não o da carga inicial) para não desfazer movimentações
        statusTicketId: MAPA_STATUS_PARA_ID[ticketAtual.status],
      });
    } catch (erro) {
      console.error('Erro ao salvar prioridade no banco:', erro);

      // Se a API falhar, volta a prioridade anterior para não dessincronizar
      setTickets((listaAtual) =>
        listaAtual.map((t) =>
          t.id === idDoTicket ? { ...t, prioridade: prioridadeAnterior } : t
        )
      );
    }
  };

  // Move o ticket para a etapa anterior do fluxo e persiste no banco
  // (iniciar, concluir e transferir agora são feitos por drag and drop)
  const voltarTicket = (id: string) => {
    const ticketAtual = tickets.find((t) => t.id === id);
    if (!ticketAtual) return;

    if (ticketAtual.status === 'Concluídos') {
      atualizarStatusTicket(id, 'Em Andamento');
    } else if (ticketAtual.status === 'Em Andamento' || ticketAtual.status === 'Transferência') {
      atualizarStatusTicket(id, 'Pendentes');
    }
  };

  // Adiciona um novo ticket localmente (próximo passo: ligar ao POST /api/Ticket)
  const adicionarTicket = (statusDestino: StatusTicket) => {
    const tituloNovo = window.prompt(`Título do novo ticket em "${statusDestino}":`);
    if (!tituloNovo || !tituloNovo.trim()) return;

    const descricaoNova = window.prompt('Descrição breve (opcional):') || '';
    const prioridadeDigitada = window.prompt('Prioridade (Alta, Média ou Baixa):', 'Média');

    let prioridadeEscolhida: PrioridadeTicket = 'Média';
    if (prioridadeDigitada) {
      const textoLimpo = prioridadeDigitada.trim().toLowerCase();
      if (textoLimpo === 'alta') prioridadeEscolhida = 'Alta';
      if (textoLimpo === 'baixa') prioridadeEscolhida = 'Baixa';
    }

    const proximoNumero = String(tickets.length + 1).padStart(2, '0');

    const novoTicket: ItemTicket = {
      id: proximoNumero,
      titulo: tituloNovo.trim(),
      descricao: descricaoNova.trim(),
      status: statusDestino,
      prioridade: prioridadeEscolhida,
      responsavel: 'Dev Jr',
    };

    setTickets((listaAtual) => [...listaAtual, novoTicket]);
  };

  // Mostra só tickets do projeto atual e de responsáveis que participam dele
  const ticketVisivel = (ticket: ItemTicket) => {
    const dadosApi = ticketsApi[ticket.id];
    if (!dadosApi) return true; // ticket criado localmente, ainda sem dados da API

    if (projetoAtualId && dadosApi.projetoId !== projetoAtualId) return false;
    if (membrosProjeto && !membrosProjeto.has(dadosApi.usuarioResponsavel)) return false;

    return true;
  };

  const listarPorStatus = (statusColuna: StatusTicket) => {
    if (filtro === 'tickets' && statusColuna === 'Concluídos') {
      return [];
    }
    return tickets.filter((t) => t.status === statusColuna && ticketVisivel(t));
  };

  const nomeProjeto = projetoAtualId
    ? Object.values(ticketsApi).find((t) => t.projetoId === projetoAtualId)?.nomeProjeto
    : undefined;

  const colunas: { titulo: StatusTicket; textoBotao: string; iconeBotao: string }[] = [
    { titulo: 'Pendentes', textoBotao: 'Adicionar Ticket', iconeBotao: '/icon/IAdd.svg' },
    { titulo: 'Em Andamento', textoBotao: 'Adicionar Ticket', iconeBotao: '/icon/IAdd.svg' },
    { titulo: 'Concluídos', textoBotao: 'Adicionar Ticket', iconeBotao: '/icon/IAdd.svg' },
    { titulo: 'Transferência', textoBotao: 'Pedir Transferência', iconeBotao: '/icon/ITransfer.svg' },
  ];

  return (
    <>
      <header className="header-projetos">
        <h1>To-Do List</h1>
      </header>

      <div className={styles.projectBar}>
        <h2>{nomeProjeto ?? 'Selecione um projeto'}</h2>

        <div className={styles.projectActions}>
          <div className={styles.campoSelect}>
            <select
              className={styles.select}
              value={filtro}
              onChange={(e) => setFiltro(e.target.value as 'tickets' | 'todos')}
            >
              <option value="todos">Todos</option>
              <option value="tickets">Tickets (Ativos)</option>
            </select>
            <img src="/icon/IDown.svg" alt="" className={`button-icon ${styles.selectIcon}`} />
          </div>

          <button type="button" className="big-button">
            <img src="/icon/ITrocarProjeto.svg" alt="" className="button-icon-big" />
            <span>Trocar Projeto</span>
          </button>
        </div>
      </div>

      <section className={styles.board}>
        {colunas.map((coluna) => {
          const estaDestacada = colunaEmFoco === coluna.titulo;
          const ticketsDaColuna = listarPorStatus(coluna.titulo);

          return (
            <div
              key={coluna.titulo}
              className={`container-25op ${styles.columnCard} ${estaDestacada ? styles.columnDragOver : ''}`}
              onDragOver={(e) => permitirSoltar(e, coluna.titulo)}
              onDragLeave={() => setColunaEmFoco(null)}
              onDrop={() => soltarNaColuna(coluna.titulo)}
            >
              <h3>{coluna.titulo} ({ticketsDaColuna.length})</h3>
              <div className={styles.cardsList}>
                {ticketsDaColuna.map((ticket) => (
                  <Ticket
                    key={ticket.id}
                    {...ticket}
                    aoIniciarArrasto={() => iniciarArrasto(ticket.id)}
                    aoVoltar={
                      coluna.titulo !== 'Pendentes'
                        ? () => voltarTicket(ticket.id)
                        : undefined
                    }
                    aoMudarPrioridade={() => alternarPrioridade(ticket.id)}
                  />
                ))}
              </div>

              <button
                type="button"
                className={`button-todo ${styles.addButton}`}
                onClick={() => adicionarTicket(coluna.titulo)}
              >
                <img src={coluna.iconeBotao} alt="" className="button-icon" />
                <span>{coluna.textoBotao}</span>
              </button>
            </div>
          );
        })}
      </section>
    </>
  );
}
</file>

<file path="src/app/(sistema)/to-do/to-do.module.css">
.projectBar {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

.projectActions {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 1rem;
}

.campoSelect {
  position: relative;
  display: inline-flex;
  align-items: center;
  background-color: var(--roxo-claro3);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
}

.select {
  appearance: none;
  -webkit-appearance: none;
  background: transparent;
  border: none;
  outline: none;
  color: var(--preto);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-weight: 700;
  font-size: 0.95rem;
  padding: 0.55rem 2.2rem 0.55rem 1rem;
  cursor: pointer;
}

.selectIcon {
  position: absolute;
  right: 0.7rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}

.board {
  display: flex;
  flex-direction: row;
  flex: 1;
  min-height: 0;
  gap: 1rem;
  overflow-x: auto;
  padding: 0.5rem 0.25rem;
}

.columnCard {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 230px;
  min-height: 0;
  padding: 1rem;
}

.columnDragOver {
  outline: 2px dashed var(--roxo-escuro1);
  background-color: rgba(188, 177, 248, 0.35);
}

/* Lista de cards: mostra N tickets de uma vez e rola o resto (sem limite real de dados) */
.cardsList {
  --tickets-visiveis: 5;   /* quantos aparecem antes de rolar */
  --altura-card: 11rem;    /* ajuste para a altura real do card de ticket */
  --espaco-cards: 0.75rem;

  display: flex;
  flex-direction: column;
  flex: 0 1 auto;
  min-height: 0;
  width: 100%;
  gap: var(--espaco-cards);
  max-height: calc(
    var(--tickets-visiveis) * var(--altura-card) +
    (var(--tickets-visiveis) - 1) * var(--espaco-cards) + 0.5rem
  );
  overflow-y: auto;        /* a scrollbar roxa do globals aparece aqui */
  overflow-x: hidden;
  scrollbar-gutter: stable;
  margin: 0.75rem 0;
  padding: 0.25rem 0.4rem 0.25rem 0.25rem;
}

/* Impede que os cards sejam espremidos quando passam do limite: eles rolam */
.cardsList > * {
  flex-shrink: 0;
}

.addButton {
  justify-content: center;
  width: 100%;
  margin-top: auto;        /* botão sempre no fim da coluna */
}
</file>

<file path="src/app/(sistema)/layout.tsx">
import { Sidebar } from "@/src/components/ui/sidebar/sidebar";
import { AuthGuard } from "@/src/app/(auth)/authGuard";

export default function SistemaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <main>
        <Sidebar />
        {children}
      </main>
    </AuthGuard>
  );
}
</file>

<file path="src/app/(sistema)/template.tsx">
"use client";

import { usePathname } from "next/navigation";

export default function SistemaTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <section
      key={pathname}
      className="column flex-1 padding-sidebar hidden page-enter"
    >
      {children}
    </section>
  );
}
</file>

<file path="src/app/error.tsx">
'use client';

import { useEffect } from 'react';
import { ErrorScreen } from '@/src/components/ui/error/ErrorScreen';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Erro capturado:', error);
  }, [error]);

  return (
    <ErrorScreen
      code="500"
      badge="Falha Inesperada"
      title="Algo deu errado"
      description="Ocorreu um erro ao carregar esta tela. Você pode tentar recarregar o módulo ou voltar para a área principal."
      digest={error.digest}
      reset={reset}
    />
  );
}
</file>

<file path="src/app/globals.css">
@import "tailwindcss";

/*! Prevenção de conflito de CSS Modules com Preflight */
@layer base {
  * {
    box-sizing: border-box;
  }
}

/*? ===================== */
/*?   Animações Globais   */
/*? ===================== */

@keyframes pageFadeSlide {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.page-enter {
  animation: pageFadeSlide 0.3s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes panelSlideIn {
  from {
    opacity: 0;
    transform: translateX(18px) scale(0.985);
  }
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

@keyframes filterDropDown {
  from {
    opacity: 0;
    transform: translateY(-8px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.panel-enter {
  animation: panelSlideIn 0.28s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

@keyframes apiLoadingPulse {
  0%, 100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  50% {
    opacity: 0.45;
    transform: translateY(-2px) scale(0.99);
  }
}

.api-status-text {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  color: var(--roxo-escuro1, #390c88);
  font-size: clamp(1.4rem, 2.2vw, 2.1rem);
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.01em;
}

.api-status-loading {
  animation: apiLoadingPulse 1.3s ease-in-out infinite;
}

.api-status-dots::after {
  content: "";
  display: inline-block;
  width: 1.5em;
  text-align: left;
  animation: apiDots 1.4s steps(4, end) infinite;
}

@keyframes apiDots {
  0% { content: ""; }
  25% { content: "."; }
  50% { content: ".."; }
  75% { content: "..."; }
  100% { content: ""; }
}

@keyframes apiLoadingPulse {
  0%, 100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
  50% {
    opacity: 0.45;
    transform: translateY(-2px) scale(0.99);
  }
}

/*? ===================== */
/*?   Variáveis Globais   */
/*? ===================== */

:root {
  /** Cores: Roxos */
  --roxo-escuro1: #390c88;
  --roxo-escuro2: #5810b1;
  --roxo-escuro3: #710ec8;
  --roxo-claro1: #9660e0;
  --roxo-claro2: #BCB1F8;
  --roxo-claro3: #e5dcf9;

  /** Cores: Outros */
  --preto: #110e00;
  --branco: #fffdf4;
  --verde: #1cda88;
  --vermelho: #f2381f;
  --amarelo1: #f9ee72;
  --amarelo2: #fcf5b3;

  /** "Universalização" */
  --sombra: 0px 2px 8px 0px hsla(49, 100%, 3%, 0.4);
  --sombra-suave: 0px 2px 6px 0px rgba(17, 14, 0, 0.1);
  --borda: 20px;
  --borda-menor: 10px;
}

/*? ============================ */
/*?   Textos, Inputs & Botões    */
/*? ============================ */

h1,
h2,
h3,
h4 {
  color: var(--preto);
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
}

h1 {
  font-weight: bold;
  font-style: normal;
  font-size: 2.5rem;
  line-height: 1.1;
}

h2 {
  font-weight: bold;
  font-style: normal;
  font-size: 2rem;
}

h3 {
  font-weight: bold;
  font-size: 1.25rem;
}

button {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  padding: 0.2rem 1.5rem;
  font-size: 1rem;
  font-weight: 400;
  font-family: var(--font-sansation), system-ui, sans-serif;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  cursor: pointer;

  &:hover {
    transition: ease-in-out 0.2s;
    background-color: var(--roxo-escuro2);
  }

  &:active {
    transition: ease-in-out 0.2s;
    background-color: var(--preto);
  }
}

.big-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  padding: 0.6rem 1.5rem;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: var(--font-sansation), system-ui, sans-serif;
  border-radius: 12px;
  box-shadow: var(--sombra-suave);
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease;

  &:hover {
    background-color: var(--roxo-escuro2);
  }

  &:active {
    background-color: var(--preto);
  }
}

.big-button-voltar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background-color: rgba(255, 253, 244, 0.75);
  color: var(--preto);
  border: 1.5px solid var(--roxo-escuro1);
  padding: 0.6rem 1.5rem;
  font-size: 1.1rem;
  font-weight: 700;
  font-family: var(--font-sansation), system-ui, sans-serif;
  border-radius: 12px;
  box-shadow: none;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    background-color: var(--roxo-claro3);
  }

  &:active {
    background-color: var(--roxo-claro2);
    color: var(--preto);
  }
}

.button-todo {
  background-color: var(--roxo-claro3);
  padding: 0.4rem 1rem;
  color: var(--preto);
  font-size: 1rem;
  font-weight: 700;
  font-family: var(--font-sansation), system-ui, sans-serif;
  border-radius: var(--borda);
  box-shadow: var(--sombra);
  cursor: pointer;

  &:hover {
    transition: ease-in-out 0.2s;
    background-color: var(--roxo-claro2);
  }

  &:active {
    transition: ease-in-out 0.2s;
    background-color: var(--branco);
  }
}

.button-icon {
  width: 1.4rem;
  height: auto;
  object-fit: contain;
}

.button-icon-big {
  width: 2rem;
  height: auto;
  object-fit: contain;
}

/*? ======================== */
/*?   Layout & Utilitários   */
/*? ======================== */

html,
body {
  margin: 0;
  padding: 0;
  width: 100%;
  overflow-x: clip;
}

main {
  display: flex;
  width: calc(100vw - 4rem);
  height: calc(100vh - 4rem);
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: linear-gradient(
    180deg,
    rgba(255, 253, 244, 0.84) 50%,
    rgba(188, 177, 248, 0.74) 100%
  );
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: var(--borda);
  overflow: hidden;
  border: 1px solid rgba(255, 253, 244, 0.55);
  box-shadow: var(--sombra);
}

div {
  display: flex;
}

.row {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.column {
  display: flex;
  flex-direction: column;
}

.flex-1 {
  flex: 1;
  min-width: 0;
  min-height: 0;
}

.hidden {
  overflow: hidden;
}

.container-25op {
  background-color: rgba(255, 253, 244, 0.35);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 16px;
  border: 1px solid rgba(255, 253, 244, 0.6);
  box-shadow: var(--sombra-suave);
}

header {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  overflow: visible;
  position: relative;
  z-index: 20;
  box-sizing: border-box;
  justify-content: space-between;
  align-items: center;
}

.padding-sidebar {
  padding: 1rem 2rem 1.5rem 2rem;
}

.header-projetos,
.header-form {
  width: 100%;
  padding-top: 0;
  padding-bottom: 0.65rem;
  border-bottom: 2px solid var(--preto);
  margin-bottom: 1rem;
  display: flex;
  align-items: flex-end;
}

.header-projetos h1,
.header-form h1 {
  font-size: 3rem;
  line-height: .95;
  font-weight: 700;
  margin: 0;
}

.header-projetos {
  margin-bottom: 1rem;
}

.header-form {
  margin-bottom: 0.9rem;
}

.projetos-controls {
  position: relative;
  z-index: 20;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.filter-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.filter-wrapper .filters-dropdown {
  left: 0;
  right: auto;
}

.header-actions {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem;
}

.header-search {
  width: min(18.5rem, 100%);
}

.header-search .input {
  width: 100%;
  height: 2.65rem;
  padding-left: 2.35rem;
  padding-right: 2.2rem;
  font-size: 0.9rem;
}

.filters-dropdown {
  position: absolute;
  top: calc(100% + 0.75rem);
  right: 0;
  z-index: 50;
  width: min(320px, calc(100vw - 6rem));
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.85rem;
  padding: 1.1rem;
  background-color: var(--branco);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 0.15rem solid var(--roxo-escuro1);
  border-radius: var(--borda);
  box-shadow: var(--sombra);
  animation: filterDropDown 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.filters-dropdown-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  color: var(--roxo-escuro1);
  padding-bottom: 0.25rem;
  border-bottom: 1px solid var(--roxo-claro2);
}

.filter-toggle-btn {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  padding: 0.5rem 1.25rem;
  font-size: 1.15rem;
  font-family: var(--font-sansation), system-ui, sans-serif;
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  cursor: pointer;
}

.filter-chevron {
  transition: transform 0.2s ease;
}

.filter-chevron.open {
  transform: rotate(180deg);
}

.filter-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.35rem;
  height: 1.35rem;
  padding: 0 0.35rem;
  border-radius: 999px;
  background-color: var(--roxo-claro2);
  color: var(--preto);
  font-size: 0.8rem;
  font-weight: 700;
}

.filters-clear-btn {
  background-color: transparent;
  box-shadow: none;
  padding: 0.15rem 0.5rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--roxo-escuro2);
}

.filters-clear-btn:hover {
  background-color: var(--roxo-claro3);
}

.filters-clear-btn:active {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

.search-clear-btn {
  position: absolute;
  right: 0.8rem;
  top: 50%;
  transform: translateY(-50%);
  background-color: transparent;
  box-shadow: none;
  padding: 0rem 0.2rem;
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1;
  color: var(--roxo-escuro1);
  border-radius: 999px;
}

.search-clear-btn:hover {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
}

.search-clear-btn:active {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

/*? =============================== */
/*?   Formulários Universalizados   */
/*? =============================== */

.form-card {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  width: 100%;
  min-height: 0;
  gap: 0.95rem;
  padding: 1.25rem 1.4rem;
  overflow-y: auto;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 4rem;
  row-gap: 1rem;
  width: 100%;
}

.form-section-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  width: 100%;
  padding: 0.85rem 1.15rem;
  background-color: rgba(255, 253, 244, 0.52);
  border: 1px solid rgba(188, 177, 248, 0.8);
  border-radius: 14px;
}

.form-section-header {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid rgba(188, 177, 248, 0.55);
}

.form-section-header h3 {
  font-size: 1.05rem;
  color: var(--roxo-escuro1);
  margin: 0;
}

.form-section-icon {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

.form-section-grid-2 {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.8rem 1.25rem;
  width: 100%;
}

.form-sections-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.95rem;
  width: 100%;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  width: 100%;
}

.form-group h3,
.form-group-center h3 {
  font-size: 1.1rem;
  margin: 0;
}

.form-field-label {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.86rem;
  font-weight: 700;
  color: var(--preto);
  margin: 0;
}

.required-mark {
  color: var(--vermelho);
  margin-left: 0.15rem;
}

.form-group-center {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  width: calc(50% - 2rem);
  min-width: 17rem;
  margin: 0 auto;
}

/* Inputs e Selects em Card (Quadrado Suave) */
.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.input-leading-icon {
  position: absolute;
  left: 0.85rem;
  color: var(--roxo-escuro1);
  pointer-events: none;
  z-index: 2;
}

.input-card {
  width: 100%;
  height: 2.35rem;
  padding: 0.35rem 0.95rem;
  background-color: var(--branco);
  border: 1.5px solid rgba(57, 12, 136, 0.2);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  color: var(--preto);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.92rem;
  outline: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease,
    background-color 0.18s ease;
}

.input-card::placeholder {
  color: rgba(17, 14, 0, 0.45);
}

.input-card.has-icon {
  padding-left: 2.45rem;
}

.input-card:hover {
  border-color: var(--roxo-claro1);
  background-color: #ffffff;
  box-shadow: 0 3px 10px rgba(57, 12, 136, 0.14);
}

.input-card:focus {
  border-color: var(--roxo-escuro1);
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(150, 96, 224, 0.22);
}

/* Textarea padronizado no estilo input-card */
.textarea-card {
  height: auto;
  min-height: 7.5rem;
  padding: 0.75rem 1rem;
  line-height: 1.5;
  resize: vertical;
  font-family: inherit;
}

/* Multiselect alinhado ao padrão visual do filters-dropdown */
.multiselect-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.multiselect-hidden-validator {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
}

.multiselect-trigger {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  width: 100%;
  height: auto;
  min-height: 2.75rem;
  padding: 0.45rem 0.9rem;
  cursor: pointer;
  user-select: none;
}

.multiselect-trigger.is-open {
  border-color: var(--roxo-escuro1);
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(150, 96, 224, 0.22);
}

.multiselect-values {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.55rem;
  flex: 1;
  min-width: 0;
}

.multiselect-leading-icon {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

.multiselect-placeholder {
  color: rgba(17, 14, 0, 0.45);
  font-size: 0.92rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.multiselect-tags {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.multiselect-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.22rem 0.65rem;
  font-size: 0.84rem;
  font-weight: 700;
  font-family: var(--font-sansation), system-ui, sans-serif;
  color: var(--branco);
  background-color: var(--roxo-escuro1);
  border-radius: 999px;
  box-shadow: var(--sombra-suave);
}

.multiselect-tag-remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  box-shadow: none;
  border: none;
  border-radius: 999px;
  color: var(--roxo-claro2);
  cursor: pointer;
  padding: 0;
  transition: color 0.15s ease, transform 0.15s ease;
}

.multiselect-tag-remove:hover {
  background-color: transparent;
  color: var(--branco);
  transform: scale(1.12);
}

.multiselect-tag-remove:active {
  background-color: transparent;
  color: var(--roxo-claro3);
}

.multiselect-right-indicators {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}

.multiselect-chevron {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.multiselect-chevron.rotate {
  transform: rotate(180deg);
}

.multiselect-dropdown {
  position: absolute;
  top: calc(100% + 0.65rem);
  left: 0;
  z-index: 50;
  width: min(460px, 100%);
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  padding: 1.1rem;
  background-color: var(--branco);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 0.15rem solid var(--roxo-escuro1);
  border-radius: var(--borda);
  box-shadow: var(--sombra);
  animation: filterDropDown 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.multiselect-search-box {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.5rem;
  padding: 0.45rem 0.85rem;
  background-color: rgba(229, 220, 249, 0.45);
  border: 1.5px solid var(--roxo-claro2);
  border-radius: var(--borda-menor);
  color: var(--roxo-escuro1);
  transition: border-color 0.18s ease, background-color 0.18s ease;
}

.multiselect-search-box:focus-within {
  border-color: var(--roxo-escuro1);
  background-color: #ffffff;
}

.multiselect-search-input {
  flex: 1;
  width: 100%;
  border: none;
  outline: none;
  background: transparent;
  font-size: 0.9rem;
  font-family: var(--font-sansation), system-ui, sans-serif;
  color: var(--preto);
}

.multiselect-search-input::placeholder {
  color: rgba(17, 14, 0, 0.45);
}

.multiselect-search-clear {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background-color: transparent;
  box-shadow: none;
  padding: 0.15rem;
  color: var(--roxo-escuro1);
  border-radius: 999px;
}

.multiselect-search-clear:hover {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

.multiselect-search-clear:active {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
}

.multiselect-options {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 0.55rem;
  max-height: 13.5rem;
  overflow-y: auto;
  padding: 0.2rem 0.35rem 0.2rem 0.1rem;
}

.multiselect-option {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.55rem;
  width: 100%;
  padding: 0.55rem 0.85rem;
  border: 1.5px solid var(--roxo-claro2);
  border-radius: var(--borda-menor);
  background-color: var(--branco);
  color: var(--roxo-escuro1);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  text-align: left;
  box-shadow: var(--sombra-suave);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease,
    border-color 0.15s ease, transform 0.12s ease;
}

.multiselect-option:hover {
  background-color: var(--roxo-claro3);
  border-color: var(--roxo-escuro1);
  color: var(--roxo-escuro1);
  transform: translateY(-1px);
}

.multiselect-option:active {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

.multiselect-option.selected {
  background-color: var(--roxo-escuro1);
  border-color: var(--roxo-escuro1);
  color: var(--branco);
  box-shadow: var(--sombra);
}

.multiselect-option.selected:hover {
  background-color: var(--roxo-escuro2);
  border-color: var(--roxo-escuro2);
  color: var(--branco);
}

.multiselect-option.selected:active {
  background-color: var(--preto);
  border-color: var(--preto);
  color: var(--branco);
}

.multiselect-checkbox {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.05rem;
  height: 1.05rem;
  border-radius: 5px;
  border: 1.5px solid currentColor;
  background: transparent;
  flex-shrink: 0;
}

.multiselect-option.selected .multiselect-checkbox {
  background-color: var(--roxo-claro2);
  border-color: var(--roxo-claro2);
  color: var(--preto);
}

.multiselect-empty {
  grid-column: 1 / -1;
  margin: 0;
  padding: 1rem;
  text-align: center;
  font-size: 0.9rem;
  color: rgba(17, 14, 0, 0.55);
}

/* Custom Select alinhado ao padrão visual do multiselect e filters-dropdown */
.custom-select-wrapper {
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.custom-select-hidden-validator {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
}

.input-card.custom-select-trigger {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  width: 100%;
  height: 2.35rem;
  padding: 0.35rem 0.85rem 0.35rem 0.95rem;
  background-color: var(--branco);
  color: var(--preto);
  border: 1.5px solid rgba(57, 12, 136, 0.2);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.92rem;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
}

.input-card.custom-select-trigger:hover {
  border-color: var(--roxo-claro1);
  background-color: #ffffff;
  color: var(--preto);
  box-shadow: 0 3px 10px rgba(57, 12, 136, 0.14);
}

.input-card.custom-select-trigger:active {
  background-color: #ffffff;
  color: var(--preto);
}

.input-card.custom-select-trigger.is-open,
.input-card.custom-select-trigger:focus-visible {
  border-color: var(--roxo-escuro1);
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(150, 96, 224, 0.22);
}

.custom-select-value {
  color: var(--preto);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.custom-select-placeholder {
  color: rgba(17, 14, 0, 0.45);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.custom-select-chevron {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.custom-select-chevron.rotate {
  transform: rotate(180deg);
}

.custom-select-dropdown {
  position: absolute;
  top: calc(100% + 0.5rem);
  left: 0;
  right: 0;
  z-index: 50;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.55rem;
  padding: 0.75rem;
  background-color: var(--branco);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 0.15rem solid var(--roxo-escuro1);
  border-radius: 16px;
  box-shadow: var(--sombra);
  animation: filterDropDown 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.custom-select-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--roxo-escuro1);
  padding-bottom: 0.3rem;
  border-bottom: 1px solid var(--roxo-claro2);
}

.custom-select-options {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  max-height: 13.5rem;
  overflow-y: auto;
  padding: 0.1rem;
}

.custom-select-option {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
  padding: 0.5rem 0.8rem;
  border: 1.5px solid var(--roxo-claro2);
  border-radius: var(--borda-menor);
  background-color: var(--branco);
  color: var(--roxo-escuro1);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  text-align: left;
  box-shadow: var(--sombra-suave);
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease,
    border-color 0.15s ease, transform 0.12s ease;
}

.custom-select-option:hover {
  background-color: var(--roxo-claro3);
  border-color: var(--roxo-escuro1);
  color: var(--roxo-escuro1);
  transform: translateY(-1px);
}

.custom-select-option:active {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

.custom-select-option.selected {
  background-color: var(--roxo-escuro1);
  border-color: var(--roxo-escuro1);
  color: var(--branco);
  box-shadow: var(--sombra);
}

.custom-select-option.selected:hover {
  background-color: var(--roxo-escuro2);
  border-color: var(--roxo-escuro2);
  color: var(--branco);
}

.custom-select-option.selected:active {
  background-color: var(--preto);
  border-color: var(--preto);
  color: var(--branco);
}

.custom-select-check {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 999px;
  background-color: var(--roxo-claro2);
  color: var(--preto);
  flex-shrink: 0;
}

@keyframes filterDropUp {
  from {
    opacity: 0;
    transform: translateY(8px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.custom-select-wrapper.is-open {
  z-index: 60;
}

.custom-select-dropdown.open-upward {
  top: auto;
  bottom: calc(100% + 0.5rem);
  animation: filterDropUp 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.campo-select:has(.select-card) {
  width: 100%;
}

.select.select-card {
  width: 100%;
  height: 2.35rem;
  field-sizing: fixed;
  padding: 0.35rem 2.5rem 0.35rem 0.95rem;
  background-color: var(--branco);
  color: var(--preto);
  border: 1.5px solid rgba(57, 12, 136, 0.2);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  font-size: 0.92rem;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  transition: border-color 0.18s ease, box-shadow 0.18s ease,
    background-color 0.18s ease;
}

.select.select-card:hover {
  border-color: var(--roxo-claro1);
  background-color: #ffffff;
  box-shadow: 0 3px 10px rgba(57, 12, 136, 0.14);
}

.select.select-card:focus {
  border-color: var(--roxo-escuro1);
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(150, 96, 224, 0.22);
}

.select-chevron-icon {
  position: absolute;
  right: 0.85rem;
  top: 50%;
  transform: translateY(-50%);
  color: var(--roxo-escuro1);
  pointer-events: none;
  transition: transform 0.2s ease;
}

.campo-select .select:focus + .select-chevron-icon {
  transform: translateY(-50%) rotate(180deg);
}

/* Dropzone de Foto */
.file-dropzone {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.85rem;
  width: 100%;
  min-height: 3.85rem;
  padding: 0.55rem 1.15rem;
  background-color: rgba(255, 253, 244, 0.82);
  border: 1.5px dashed var(--roxo-claro1);
  border-radius: 12px;
  cursor: pointer;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.file-dropzone:hover,
.file-dropzone.dragging {
  border-color: var(--roxo-escuro1);
  background-color: rgba(229, 220, 249, 0.55);
}

.file-dropzone.has-file {
  justify-content: space-between;
  border-style: solid;
  border-color: var(--roxo-escuro1);
}

.file-dropzone-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
}

.file-dropzone-input {
  position: absolute;
  inset: 0;
  z-index: 1;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.file-dropzone-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

.file-dropzone-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  gap: 0.1rem;
}

.file-dropzone-title {
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--preto);
}

.file-dropzone-subtitle {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.76rem;
  color: rgba(17, 14, 0, 0.6);
}

.file-preview-btn {
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  padding: 0.38rem 0.9rem;
  background-color: var(--roxo-claro3);
  color: var(--roxo-escuro1);
  border: 1.5px solid var(--roxo-claro1);
  border-radius: var(--borda-menor);
  box-shadow: none;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.84rem;
  font-weight: 700;
  flex-shrink: 0;
  transition: background-color 0.18s ease, color 0.18s ease,
    border-color 0.18s ease;
}

.file-preview-btn:hover {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  border-color: var(--roxo-escuro1);
}

.file-preview-btn:active {
  background-color: var(--preto);
  color: var(--branco);
  border-color: var(--preto);
}

/* Modal de Preview da Imagem */
.image-preview-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: rgba(17, 14, 0, 0.55);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  animation: pageFadeSlide 0.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}

.image-preview-modal {
  display: flex;
  flex-direction: column;
  gap: 0.9rem;
  width: min(26rem, 100%);
  padding: 1.15rem 1.25rem;
  background-color: var(--branco);
  border: 1.5px solid var(--roxo-escuro1);
  border-radius: 16px;
  box-shadow: var(--sombra);
}

.image-preview-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-bottom: 0.45rem;
  border-bottom: 1px solid rgba(188, 177, 248, 0.75);
}

.image-preview-header h3 {
  margin: 0;
  font-size: 1.05rem;
  color: var(--roxo-escuro1);
}

.image-preview-close {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.3rem;
  background-color: transparent;
  color: var(--roxo-escuro1);
  border-radius: 8px;
  box-shadow: none;
}

.image-preview-close:hover {
  background-color: var(--roxo-claro3);
}

.image-preview-frame {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-height: 18rem;
  padding: 0.75rem;
  background-color: rgba(229, 220, 249, 0.38);
  border: 1px solid rgba(188, 177, 248, 0.8);
  border-radius: 12px;
  overflow: hidden;
}

.image-preview-img {
  max-width: 100%;
  max-height: 16.5rem;
  object-fit: contain;
  border-radius: 10px;
}

.image-preview-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.82rem;
  color: rgba(17, 14, 0, 0.7);
}

.image-preview-filename {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 700;
  color: var(--preto);
}

/* Rodapé de botões */
.form-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2.5rem;
  padding-top: 0.25rem;
}

.form-actions-end {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
  padding-top: 0.25rem;
}

.form-actions-start {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  padding-top: 0.25rem;
}

.form-bottom-actions {
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  gap: 1rem;
  width: 100%;
  height: 100%;
}

.form-actions .big-button,
.form-actions .big-button-voltar,
.form-actions-end .big-button,
.form-actions-end .big-button-voltar,
.form-actions-start .big-button,
.form-actions-start .big-button-voltar {
  min-width: 10.5rem;
}

.form-bottom-actions .big-button,
.form-bottom-actions .big-button-voltar {
  flex: 1;
  max-width: 13.5rem;
  min-width: 9.5rem;
}

/* Inputs e Selects Pílula (Login e outras telas) */
.input-pill {
  width: 100%;
  height: 2.5rem;
  padding: 0.4rem 1.25rem;
  background-color: var(--branco);
  border: none;
  border-radius: 999px;
  box-shadow: var(--sombra);
  color: var(--preto);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.95rem;
  outline: none;
  transition: outline 0.15s ease, box-shadow 0.2s ease;
}

.input-pill:hover {
  outline: 1.5px solid var(--roxo-claro1);
  box-shadow: 0 4px 12px rgba(57, 12, 136, 0.28);
}

.input-pill:focus {
  outline: 2px solid var(--roxo-escuro1);
}

.campo-select:has(.select-pill) {
  width: 100%;
}

.select.select-pill {
  width: 100%;
  height: 2.5rem;
  field-sizing: fixed;
  padding: 0.4rem 2.75rem 0.4rem 1.25rem;
  background-color: var(--branco);
  color: var(--preto);
  border-radius: 999px;
  font-size: 0.95rem;
}

.select.select-pill:hover {
  outline: 1.5px solid var(--roxo-claro1);
  box-shadow: 0 4px 12px rgba(57, 12, 136, 0.28);
}

.select.select-pill:focus {
  outline: 2px solid var(--roxo-escuro1);
}

.campo-select:has(.select-pill) .button-icon {
  width: 1.15rem;
  right: 1.1rem;
  filter: brightness(0);
}

.file-pill {
  width: 100%;
  height: 2.5rem;
  padding: 0.32rem 1rem;
  background-color: var(--branco);
  border: none;
  border-radius: 999px;
  box-shadow: var(--sombra);
  color: var(--preto);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.85rem;
  font-style: italic;
  cursor: pointer;
}

.file-pill::file-selector-button {
  background-color: #f3f1ea;
  color: var(--preto);
  border: 1px solid #8c8a84;
  border-radius: 999px;
  padding: 0.15rem 0.75rem;
  margin-right: 0.65rem;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.85rem;
  font-style: normal;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.file-pill::file-selector-button:hover {
  background-color: var(--roxo-claro3);
}

/*? ==================================== */
/*?   Campos com Floating Label Global   */
/*? ==================================== */

.campo-form {
  position: relative;
  display: flex;
  flex-direction: column;
  width: fit-content;
  align-items: stretch;
}

.campo-select {
  position: relative;
  display: flex;
  align-items: center;
  width: fit-content;
}

.input-icon {
  position: absolute;
  top: 50%;
  left: 0.5rem;
  transform: translateY(-50%);
  width: 1.2rem;
  height: auto;
  object-fit: contain;
  pointer-events: none;
}

.input,
.textarea {
  width: 18.5rem;
  padding: 0.4rem 2rem;
  background-color: transparent;
  border: 0.15rem solid var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  color: var(--preto);
  font-family: var(--font-sansation), system-ui, sans-serif;
  box-shadow: var(--sombra);
  font-size: 0.8rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.input:hover,
.textarea:hover {
  border-color: var(--roxo-escuro2);
  box-shadow: 0 3px 10px rgba(57, 12, 136, 0.28);
}

.input:focus,
.textarea:focus {
  border-color: var(--roxo-escuro1);
}

/* Wrapper do input de data */
.date-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  cursor: pointer;
}

.date-input-wrapper.is-disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Campo de data no padrão do sistema */
.date-input-field {
  width: 100%;
  padding-right: 2.4rem;
  cursor: pointer;
  color-scheme: light;
}

.date-input-field:hover:not(:disabled) {
  border-color: var(--roxo-escuro1, #390c88);
}

.date-input-field:focus {
  border-color: var(--roxo-escuro1, #390c88);
  box-shadow: 0 0 0 3px rgba(57, 12, 136, 0.14);
}

/* Esconde o ícone nativo do Chrome/Edge/Safari para usar o da Lucide */
.date-input-field::-webkit-calendar-picker-indicator {
  opacity: 0;
  position: absolute;
  right: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

/* Mantém a tipografia limpa dentro dos segmentos dd/mm/aaaa */
.date-input-field::-webkit-datetime-edit {
  padding: 0;
  color: var(--preto, #110e00);
}

.date-input-field::-webkit-datetime-edit-text {
  color: #8b8696;
  padding: 0 0.1rem;
}

/* Ícone customizado à direita */
.date-input-icon {
  position: absolute;
  right: 0.95rem;
  color: var(--roxo-escuro1, #390c88);
  opacity: 0.85;
  pointer-events: none; /* Faz o clique atravessar o ícone direto para o input */
  transition: transform 0.15s ease, opacity 0.15s ease;
}

.date-input-wrapper:hover:not(.is-disabled) .date-input-icon,
.date-input-wrapper:focus-within .date-input-icon {
  opacity: 1;
  transform: scale(1.06);
}

.select {
  width: fit-content;
  field-sizing: content;
  padding: 0.4rem 3rem 0.4rem 1rem;
  border-radius: var(--borda-menor);
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1rem;
  box-shadow: var(--sombra);
  outline: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  appearance: none;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease,
    box-shadow 0.2s ease;

  &::-ms-expand {
    display: none;
  }
}

.select:hover {
  background-color: var(--roxo-escuro2);
}

.select::picker-icon {
  display: none;
}

.select::picker(select) {
  appearance: base-select;
  background-color: var(--branco);
  border: 0.15rem solid var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra);
  padding: 0.25rem;
  margin-top: 0.35rem;
}

.select option {
  background-color: var(--branco);
  color: var(--roxo-escuro1);
  padding: 0.45rem 0.75rem;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.select option:hover,
.select option:focus {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

.select option:checked {
  background-color: var(--roxo-escuro2);
  color: var(--branco);
  font-weight: 700;
}

.campo-select .button-icon {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.6rem;
  height: auto;
  object-fit: contain;
  pointer-events: none;
  transition: transform 0.2s ease;
}

.campo-select .select:focus + .button-icon {
  transform: translateY(-50%) rotate(180deg);
}

.label {
  position: absolute;
  top: 50%;
  left: 1.5rem;
  padding: 0rem 0.5rem;
  color: var(--roxo-escuro1);
  font-weight: normal;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.95rem;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--borda-menor);
  transform: translateY(-50%);
  pointer-events: none;
  transition: top 0.15s ease, font-size 0.15s ease, color 0.15s ease,
    transform 0.15s ease, background-color 0.15s ease;
}

:is(.input, .textarea):focus ~ .label,
:is(.input, .textarea):not(:placeholder-shown) ~ .label,
.select:focus ~ .label,
.select:valid ~ .label,
.campo-select:is(.open, .has-value) .label {
  top: 0;
  color: var(--branco);
  font-size: 0.9rem;
  background: var(--roxo-escuro1);
  transform: translateY(-75%);
}

.campo-form:has(.textarea) .label {
  top: 1.2rem;
  transform: none;
}

.campo-form:has(.textarea) .textarea:is(:focus, :not(:placeholder-shown)) ~ .label {
  top: 0;
  transform: translateY(-50%);
}

/*? ================================ */
/*?   DatePicker Personalizado       */
/*? ================================ */

.datepicker-wrapper {
  position: relative;
  width: 100%;
  min-width: 0;
}

.datepicker-hidden-validator {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  pointer-events: none;
}

.input-card.datepicker-trigger {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  width: 100%;
  height: 2.35rem;
  padding: 0.35rem 0.85rem 0.35rem 0.95rem;
  background-color: var(--branco);
  color: var(--preto);
  border: 1.5px solid rgba(57, 12, 136, 0.2);
  border-radius: var(--borda-menor);
  box-shadow: var(--sombra-suave);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.92rem;
  font-weight: 400;
  text-align: left;
  cursor: pointer;
}

.input-card.datepicker-trigger:hover {
  border-color: var(--roxo-claro1);
  background-color: #ffffff;
  color: var(--preto);
  box-shadow: 0 3px 10px rgba(57, 12, 136, 0.14);
}

.input-card.datepicker-trigger:active {
  background-color: #ffffff;
  color: var(--preto);
}

.input-card.datepicker-trigger.is-open,
.input-card.datepicker-trigger:focus-visible {
  border-color: var(--roxo-escuro1);
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(150, 96, 224, 0.22);
}

.datepicker-trigger-left {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  min-width: 0;
  flex: 1;
}

.datepicker-icon {
  color: var(--roxo-escuro1);
  flex-shrink: 0;
}

.datepicker-value {
  color: var(--preto);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.datepicker-placeholder {
  color: rgba(17, 14, 0, 0.45);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.datepicker-popover {
  position: fixed;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  background-color: var(--branco, #fffdf4);
  border: 2px solid var(--roxo-escuro1, #390c88);
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(17, 14, 0, 0.22);
  padding: 0.55rem 0.65rem;
}

.datepicker-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  padding-bottom: 0.3rem;
  border-bottom: 1px solid var(--roxo-claro2);
  flex-shrink: 0;
}

.datepicker-month-label {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--roxo-escuro1);
  text-transform: capitalize;
}

.datepicker-nav-group {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.datepicker-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.55rem;
  height: 1.55rem;
  padding: 0;
  background-color: var(--roxo-claro3);
  color: var(--roxo-escuro1);
  border: 1px solid var(--roxo-claro2);
  border-radius: 7px;
  box-shadow: none;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.12s ease;
}

.datepicker-nav-btn:hover {
  background-color: var(--roxo-escuro1);
  color: var(--branco);
  transform: translateY(-1px);
}

.datepicker-nav-btn:active {
  background-color: var(--preto);
  color: var(--branco);
}

.datepicker-weekdays {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.15rem;
  width: 100%;
  text-align: center;
  flex-shrink: 0;
}

.datepicker-weekday {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 0.72rem;
  font-weight: 700;
  color: rgba(17, 14, 0, 0.65);
  padding: 0.1rem 0;
}

.datepicker-grid {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 0.15rem;
  width: 100%;
}

.datepicker-day {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 1.65rem;
  padding: 0;
  background-color: transparent;
  color: var(--preto);
  border: 1.5px solid transparent;
  border-radius: 7px;
  box-shadow: none;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.8rem;
  font-weight: 400;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.datepicker-day:hover:not(:disabled) {
  background-color: var(--roxo-claro3);
  border-color: var(--roxo-claro1);
  color: var(--roxo-escuro1);
  font-weight: 700;
}

.datepicker-day:active:not(:disabled) {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

.datepicker-day.outside-month {
  color: rgba(17, 14, 0, 0.32);
}

.datepicker-day.is-today:not(.is-selected) {
  border-color: var(--roxo-claro1);
  background-color: rgba(229, 220, 249, 0.45);
  color: var(--roxo-escuro1);
  font-weight: 700;
}

.datepicker-day.is-selected,
.datepicker-day.is-selected:hover:not(:disabled) {
  background-color: var(--roxo-escuro1);
  border-color: var(--roxo-escuro1);
  color: var(--branco);
  font-weight: 700;
  box-shadow: var(--sombra-suave);
}

.datepicker-day:disabled {
  opacity: 0.28;
  cursor: not-allowed;
}

.datepicker-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  width: 100%;
  padding-top: 0.3rem;
  border-top: 1px solid var(--roxo-claro2);
  flex-shrink: 0;
}

.datepicker-footer-btn {
  padding: 0.2rem 0.55rem;
  background-color: transparent;
  color: var(--roxo-escuro1);
  border-radius: 7px;
  box-shadow: none;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.78rem;
  font-weight: 700;
  cursor: pointer;
}

.datepicker-footer-btn:hover {
  background-color: var(--roxo-claro3);
  color: var(--roxo-escuro2);
}

.datepicker-footer-btn:active {
  background-color: var(--roxo-claro2);
  color: var(--preto);
}

/*? ============================ */
/*?   Scrollbar Personalizada    */
/*? ============================ */

@supports (-moz-appearance: none) {
  * {
    scrollbar-width: thin;
    scrollbar-color: var(--roxo-escuro1, #390c88) var(--roxo-claro2, #BCB1F8);
  }
}

*::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

*::-webkit-scrollbar-button:single-button {
  width: 0;
  height: 0;
  background-color: transparent;
}

*::-webkit-scrollbar-track {
  background-color: var(--roxo-claro3);
  border-radius: 999px;
  box-shadow: inset 0 2px 5px rgba(57, 12, 136, 0.35),
    inset 0 0 2px rgba(17, 14, 0, 0.25);
}

*::-webkit-scrollbar-thumb {
  background-color: var(--roxo-escuro1, #390c88);
  border-radius: 999px;
}

*::-webkit-scrollbar-thumb:hover {
  background-color: var(--roxo-escuro2, #5810b1);
}

/*? ============================ */
/*?   Responsividade Geral       */
/*? ============================ */

@media (max-height: 820px) {
  .padding-sidebar {
    padding: 1.15rem 1.75rem;
  }

  .header-form {
    margin-bottom: 0.65rem;
    padding-bottom: 0.4rem;
  }

  .header-form h1 {
    font-size: 2.15rem;
  }

  .form-card {
    gap: 0.7rem;
    padding: 0.95rem 1.2rem;
  }

  .form-section-card {
    gap: 0.5rem;
    padding: 0.7rem 1rem;
  }

  .form-section-grid-2 {
    gap: 0.6rem 1.1rem;
  }

  .form-sections-row {
    gap: 0.7rem;
  }

  .file-dropzone {
    min-height: 3.35rem;
    padding: 0.45rem 0.9rem;
  }
}

@media (max-width: 1100px) {
  .form-sections-row {
    grid-template-columns: 1fr;
  }

  .form-bottom-actions {
    padding-top: 0.25rem;
  }
}

@media (max-width: 1024px) {
  .form-card {
    padding: 1.25rem;
  }

  .form-grid {
    column-gap: 2.5rem;
  }

  .form-group-center {
    width: calc(50% - 1.25rem);
  }
}

@media (max-width: 960px) {
  .header-projetos {
    margin-bottom: 2.25rem;
  }
}

@media (max-width: 768px) {
  main {
    flex-direction: column;
    width: calc(100vw - 2rem);
    height: calc(100vh - 2rem);
  }

  .form-grid,
  .form-section-grid-2 {
    grid-template-columns: 1fr;
  }

  .form-group-center {
    width: 100%;
    min-width: 0;
  }

  .form-actions,
  .form-actions-end,
  .form-actions-start,
  .form-bottom-actions {
    gap: 1rem;
    width: 100%;
  }

  .form-actions .big-button,
  .form-actions .big-button-voltar,
  .form-actions-end .big-button,
  .form-actions-end .big-button-voltar,
  .form-actions-start .big-button,
  .form-actions-start .big-button-voltar,
  .form-bottom-actions .big-button,
  .form-bottom-actions .big-button-voltar {
    flex: 1;
    max-width: none;
    min-width: 0;
    font-size: 1rem;
  }
}

@media (max-width: 640px) {
  .header-projetos {
    margin-bottom: 0.85rem;
  }

  .header-actions,
  .projetos-controls {
    width: 100%;
    justify-content: space-between;
  }

  .header-search {
    flex: 1 1 100%;
    width: 100%;
  }

  .filter-wrapper {
    width: 100%;
  }

  .filters-dropdown,
  .filter-wrapper .filters-dropdown,
  .multiselect-dropdown {
    left: 0;
    right: 0;
    width: 100%;
  }

  .multiselect-options {
    grid-template-columns: 1fr;
  }

  .big-button {
    font-size: 1.05rem;
    padding: 0.5rem 1rem;
  }
}
</file>

<file path="src/app/layout.tsx">
import type { Metadata } from "next";
import { Chakra_Petch, Sansation } from "next/font/google";
import MicroSlatsBackground from "../components/ui/background/MicroSlatsBackground";
import "./globals.css";
import { Sidebar } from "@/src/components/ui/sidebar/sidebar";
import { Providers } from "./providers";

//? Configurando a Chakra Petch
const chakraPetch = Chakra_Petch({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-chakra-petch",
});

//? Configurando a Sansation
const sansation = Sansation({
  weight: ["300", "400", "700"],
  subsets: ["latin"],
  variable: "--font-sansation",
});

export const metadata: Metadata = {
  title: "SkaL4ble",
  description: "Aplicação Next.js", //* Mudar a descrição depois...
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="pt-BR" className={`${chakraPetch.variable} ${sansation.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sansation">
        <Providers>
          <MicroSlatsBackground>
            {children}
          </MicroSlatsBackground>
        </Providers>
      </body>
    </html>
  );
}
</file>

<file path="src/app/not-found.tsx">
import { ErrorScreen } from '@/src/components/ui/error/ErrorScreen';

export default function NotFound() {
  return (
    <ErrorScreen
      code="404"
      badge="Rota Inexistente"
      title="Página não encontrada"
      description="O endereço que você tentou acessar não existe, foi movido ou está temporariamente indisponível."
    />
  );
}
</file>

<file path="src/app/page.tsx">
//! Esse page.tsx não pertence a nenhuma tela em especifíco,
//! entenda ele como uma forma de configurar rotas.
import { redirect, RedirectType } from 'next/navigation';

export default function Login() {
  redirect('/Login', RedirectType.replace);
}
</file>

<file path="src/app/providers.tsx">
"use client";

import { ReactNode } from "react";
import { AuthProvider } from "../context/AuthContext";

export function Providers({ children }: { children: ReactNode }) {
    return <AuthProvider>{children}</AuthProvider>;
}
</file>

<file path="src/components/ReactBits/MicroSlats.tsx">
'use client';

import { useEffect, useMemo, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Renderer, Program, Mesh, Triangle, RenderTarget, Texture } from 'ogl';

type SwellPreset = 'swell' | 'tide' | 'storm' | 'signal';
type Rgba = [number, number, number, number];

interface WaveValues {
  scale: number;
  speed: number;
  direction: number;
  chop: number;
  stretch: number;
  glint: number;
  contrast: number;
  perspective: number;
  fog: number;
}

export interface MicroSlatsProps extends Partial<WaveValues> {
  preset?: SwellPreset;
  color?: string;
  glintColor?: string;
  backgroundColor?: string;
  slatWidth?: number;
  slatHeight?: number;
  gap?: number;
  roundness?: number;
  interactive?: boolean;
  cursorStrength?: number;
  cursorSize?: number;
  swirl?: number;
  trail?: number;
  lean?: number;
  intro?: boolean;
  introDuration?: number;
  paused?: boolean;
  className?: string;
  style?: CSSProperties;
}

interface Settings extends WaveValues {
  color: Rgba;
  glintColor: Rgba;
  backgroundColor: Rgba;
  slatWidth: number;
  slatHeight: number;
  gap: number;
  roundness: number;
  interactive: boolean;
  cursorStrength: number;
  cursorSize: number;
  swirl: number;
  trail: number;
  lean: number;
  intro: boolean;
  introDuration: number;
  paused: boolean;
}

interface GridLayout {
  slatW: number;
  slatH: number;
  tilt: number;
  grid: number[];
  origin: number[];
}

interface Pair {
  read: RenderTarget;
  write: RenderTarget;
  swap: () => void;
}

interface Fluid {
  width: number;
  height: number;
  velocity: Pair;
  ink: Pair;
  pressure: Pair;
  divergence: RenderTarget;
  curl: RenderTarget;
}

type Splat = [number, number, number, number, number | null];

const SWELL_PRESETS: Record<SwellPreset, WaveValues> = {
  swell: {
    scale: 1.8,        // Ondas mais largas e espaçadas (era 1.5)
    speed: 0.18,       // Movimento bem lento e ambiental (era 0.6)
    direction: 250,
    chop: 0.18,        // Ondulação suave, sem picos agressivos (era 0.55)
    stretch: 0,
    glint: 0.12,       // Quase sem reflexos estourados (era 0.7)
    contrast: 0.85,    // Menor diferença entre barras claras e escuras (era 1.25)
    perspective: 0.5,
    fog: 0.7           // Desvanece mais as barras distantes (era 0.55)
  },
  tide: {
    scale: 1.3,
    speed: 0.5,
    direction: 262,
    chop: 0.2,
    stretch: 0.12,
    glint: 0.45,
    contrast: 1.1,
    perspective: 0.5,
    fog: 0.4
  },
  storm: {
    scale: 0.55,
    speed: 1.6,
    direction: 236,
    chop: 1,
    stretch: 0.3,
    glint: 1.3,
    contrast: 1.8,
    perspective: 0.8,
    fog: 0.35
  },
  signal: {
    scale: 0.85,
    speed: 1.2,
    direction: 180,
    chop: 0.6,
    stretch: 0.85,
    glint: 0.25,
    contrast: 1.2,
    perspective: 0,
    fog: 0
  }
};

const FLUID_SIZE = 96;
const PRESSURE_STEPS = 16;
const SPLAT_FORCE = 6900;
const SPLASH_JETS = 3;
const PIXEL_BUDGET = 4.5e6;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const parseColor = (value: string, fallback: Rgba): Rgba => {
  try {
    const ctx = document.createElement('canvas').getContext('2d');
    if (!ctx) return fallback;
    ctx.fillStyle = '#000000';
    ctx.fillStyle = value;
    const resolved = ctx.fillStyle;
    if (resolved.startsWith('#')) {
      const n = parseInt(resolved.slice(1), 16);
      return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, 1];
    }
    const parts = resolved.match(/[\d.]+/g);
    if (!parts || parts.length < 3) return fallback;
    return [Number(parts[0]) / 255, Number(parts[1]) / 255, Number(parts[2]) / 255, parts[3] ? Number(parts[3]) : 1];
  } catch {
    return fallback;
  }
};

const passVertex = `#version 300 es
in vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fluidVertex = `#version 300 es
in vec2 position;
uniform vec2 uTexel;
out vec2 vUv;
out vec2 vL;
out vec2 vR;
out vec2 vT;
out vec2 vB;
void main() {
  vUv = position * 0.5 + 0.5;
  vL = vUv - vec2(uTexel.x, 0.0);
  vR = vUv + vec2(uTexel.x, 0.0);
  vT = vUv + vec2(0.0, uTexel.y);
  vB = vUv - vec2(0.0, uTexel.y);
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fluidHead = `#version 300 es
precision highp float;
in vec2 vUv;
in vec2 vL;
in vec2 vR;
in vec2 vT;
in vec2 vB;
out vec4 fragColor;
`;

const splatFragment = `${fluidHead}
uniform sampler2D uTarget;
uniform float uAspect;
uniform vec2 uPoint;
uniform vec3 uValue;
uniform float uRadius;
void main() {
  vec2 offset = vUv - uPoint;
  offset.x *= uAspect;
  float falloff = exp(-dot(offset, offset) / uRadius);
  fragColor = vec4(texture(uTarget, vUv).xyz + uValue * falloff, 1.0);
}
`;

const curlFragment = `${fluidHead}
uniform sampler2D uVelocity;
void main() {
  float left = texture(uVelocity, vL).y;
  float right = texture(uVelocity, vR).y;
  float top = texture(uVelocity, vT).x;
  float bottom = texture(uVelocity, vB).x;
  fragColor = vec4(0.5 * (right - left - top + bottom), 0.0, 0.0, 1.0);
}
`;

const vorticityFragment = `${fluidHead}
uniform sampler2D uVelocity;
uniform sampler2D uCurl;
uniform float uSwirl;
uniform float uDt;
void main() {
  float left = texture(uCurl, vL).x;
  float right = texture(uCurl, vR).x;
  float top = texture(uCurl, vT).x;
  float bottom = texture(uCurl, vB).x;
  float middle = texture(uCurl, vUv).x;
  vec2 force = 0.5 * vec2(abs(top) - abs(bottom), abs(right) - abs(left));
  force = force / (length(force) + 0.0001) * uSwirl * middle;
  force.y = -force.y;
  vec2 velocity = texture(uVelocity, vUv).xy + force * uDt;
  fragColor = vec4(clamp(velocity, -1000.0, 1000.0), 0.0, 1.0);
}
`;

const divergenceFragment = `${fluidHead}
uniform sampler2D uVelocity;
void main() {
  vec2 middle = texture(uVelocity, vUv).xy;
  float left = vL.x < 0.0 ? -middle.x : texture(uVelocity, vL).x;
  float right = vR.x > 1.0 ? -middle.x : texture(uVelocity, vR).x;
  float top = vT.y > 1.0 ? -middle.y : texture(uVelocity, vT).y;
  float bottom = vB.y < 0.0 ? -middle.y : texture(uVelocity, vB).y;
  fragColor = vec4(0.5 * (right - left + top - bottom), 0.0, 0.0, 1.0);
}
`;

const pressureFragment = `${fluidHead}
uniform sampler2D uPressure;
uniform sampler2D uDivergence;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  float divergence = texture(uDivergence, vUv).x;
  fragColor = vec4((left + right + top + bottom - divergence) * 0.25, 0.0, 0.0, 1.0);
}
`;

const projectFragment = `${fluidHead}
uniform sampler2D uPressure;
uniform sampler2D uVelocity;
void main() {
  float left = texture(uPressure, vL).x;
  float right = texture(uPressure, vR).x;
  float top = texture(uPressure, vT).x;
  float bottom = texture(uPressure, vB).x;
  vec2 velocity = texture(uVelocity, vUv).xy - vec2(right - left, top - bottom);
  fragColor = vec4(velocity, 0.0, 1.0);
}
`;

const advectFragment = `${fluidHead}
uniform sampler2D uVelocity;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uDt;
uniform float uFade;
void main() {
  vec2 from = vUv - uDt * texture(uVelocity, vUv).xy * uTexel;
  fragColor = texture(uSource, from) / (1.0 + uFade * uDt);
}
`;

const scaleFragment = `${fluidHead}
uniform sampler2D uSource;
uniform float uValue;
void main() {
  fragColor = texture(uSource, vUv) * uValue;
}
`;

const fieldFragment = `#version 300 es
precision highp float;
uniform vec2 uSize;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uTime;
uniform float uScale;
uniform float uDirection;
uniform float uChop;
uniform float uStretch;
uniform float uGlint;
uniform float uContrast;
uniform float uPerspective;
uniform float uFog;
uniform float uIntro;
uniform sampler2D tVelocity;
uniform sampler2D tInk;
uniform vec2 uFluidTexel;
uniform float uFluid;
uniform float uInk;
uniform float uLean;
out vec4 fragColor;

const float TURN[4] = float[4](0.0, -0.95, 0.78, 1.62);
const float LENGTH[4] = float[4](2.6, 1.7, 1.12, 0.76);
const float HEIGHT[4] = float[4](1.0, 0.75, 0.5, 0.3);
const float SHIFT[4] = float[4](0.0, 2.3, 4.1, 1.1);

void main() {
  vec2 cell = floor(gl_FragCoord.xy);
  float row = uGrid.y - 1.0 - cell.y;
  vec2 center = uOrigin + vec2(cell.x, row) * uGrid.zw + uSlat * 0.5;
  float v = clamp(center.y / uSize.y, 0.0, 1.0);

  vec2 flow = vec2(0.0);
  float ink = 0.0;
  if (uFluid > 0.5) {
    vec2 fluidUv = clamp(vec2(center.x / uSize.x, 1.0 - center.y / uSize.y), 0.0, 1.0);
    flow = texture(tVelocity, fluidUv).xy * uFluidTexel * uSize;
    ink = texture(tInk, fluidUv).x;
  }

  float horizon = mix(8.0, 0.5, uPerspective);
  float depth = (1.0 + horizon) / (v + horizon);
  vec2 world = vec2((center.x - uSize.x * 0.5) / uSize.y * depth, (depth - 1.0) * horizon * 2.2);
  world -= flow * 0.00018 * depth;
  world /= max(uScale, 0.05);

  float meander = 0.55 * sin(dot(world, vec2(0.23, 0.41)) * 0.9 + uTime * 0.13)
    + 0.3 * sin(dot(world, vec2(-0.37, 0.19)) * 1.4 - uTime * 0.09);

  float steep = uChop * 0.45;
  float height = 0.0;
  float total = 0.0;
  for (int i = 0; i < 4; i++) {
    float angle = uDirection + TURN[i];
    vec2 heading = vec2(cos(angle), sin(angle));
    float k = 6.2831853 / LENGTH[i];
    float omega = sqrt(9.81 * k) * 0.35;
    float theta = k * dot(world, heading) - omega * uTime + SHIFT[i] + meander * (0.6 + 0.3 * float(i));
    height += HEIGHT[i] * (cos(theta) + steep * cos(2.0 * theta));
    total += HEIGHT[i] * (1.0 + steep);
  }
  float level = clamp(0.5 + 0.5 * height / (total * 0.85), 0.0, 1.0);
  float crest = smoothstep(0.6, 1.0, level);
  float glint = crest * crest * uGlint;

  float haze = mix(1.0, 1.0 - uFog, pow(1.0 - v, 1.4));
  float light = (pow(level, uContrast) + glint * 0.8) * haze;
  float glow = 1.0 - exp(-max(ink, 0.0) * uInk * 1.6);
  light = 1.0 - (1.0 - clamp(light, 0.0, 1.0)) * (1.0 - glow);

  float front = uIntro * 1.35;
  float reveal = 1.0 - smoothstep(front - 0.35, front, v);
  float sweep = exp(-pow((v - front + 0.22) / 0.07, 2.0)) * (1.0 - uIntro);
  light = (light + sweep * 0.8) * reveal;
  light = max(light, 0.045 * reveal);
  float span = mix(1.0 - uStretch, 1.0, level) + glow * 0.3;
  span = clamp(span, 0.08, 1.0) * mix(0.1, 1.0, reveal);
  float tint = clamp(max(glint * 1.4, glow * 0.9) + sweep, 0.0, 1.0);
  float lean = clamp(flow.x / 1400.0, -1.0, 1.0) * uLean * reveal;

  fragColor = vec4(clamp(light, 0.0, 1.0), span, tint, 0.5 + 0.5 * lean);
}
`;

const slatFragment = `#version 300 es
precision highp float;
uniform sampler2D tField;
uniform vec2 uSize;
uniform float uDpr;
uniform vec4 uGrid;
uniform vec2 uOrigin;
uniform vec2 uSlat;
uniform float uRound;
uniform float uTilt;
uniform vec3 uColor;
uniform vec3 uGlintColor;
uniform vec4 uBackground;
out vec4 fragColor;

float pill(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uSize.y * uDpr - gl_FragCoord.y) / uDpr;
  vec2 local = p - uOrigin;
  vec2 cell = floor(local / uGrid.zw);
  vec4 background = vec4(uBackground.rgb * uBackground.a, uBackground.a);
  vec4 slat = vec4(0.0);
  int reach = uTilt > 0.0 ? 1 : 0;
  for (int dx = -1; dx <= 1; dx++) {
    if (abs(dx) > reach) continue;
    vec2 neighbour = cell + vec2(float(dx), 0.0);
    if (neighbour.x < 0.0 || neighbour.y < 0.0 || neighbour.x >= uGrid.x || neighbour.y >= uGrid.y) continue;
    vec4 field = texelFetch(tField, ivec2(int(neighbour.x), int(uGrid.y - 1.0 - neighbour.y)), 0);
    vec2 offset = local - neighbour * uGrid.zw - uSlat * 0.5;
    float angle = (field.a - 0.5) * 2.0 * uTilt;
    float c = cos(angle);
    float s = sin(angle);
    vec2 turned = vec2(c * offset.x + s * offset.y, c * offset.y - s * offset.x);
    vec2 halfSize = vec2(uSlat.x * 0.5, uSlat.y * 0.5 * field.g);
    float radius = uRound * min(halfSize.x, halfSize.y);
    float alpha = clamp(0.5 - pill(turned, halfSize, radius) * uDpr, 0.0, 1.0) * field.r;
    if (alpha > slat.a) slat = vec4(mix(uColor, uGlintColor, field.b) * alpha, alpha);
  }
  fragColor = slat + background * (1.0 - slat.a);
}
`;

const MicroSlats = ({
  preset = 'swell',
  color = '#710ec8',        // Roxo mais fechado para não competir com a UI (era '#A855F7')
  glintColor = '#BCB1F8',   // Reflexo lilás suave em vez de branco puro (era '#ffffff')
  backgroundColor = '#000000',
  slatWidth = 10,
  slatHeight = 25,
  gap = 3,
  roundness = 0.75,
  scale,
  speed,
  direction,
  chop,
  stretch,
  glint,
  contrast,
  perspective,
  fog,
  interactive = false,      // Desativa o rastro e clique do mouse (era true)
  cursorStrength = 0,
  cursorSize = 40,
  swirl = 0,
  trail = 1.4,
  lean = 0,
  intro = false,            // Remove o clarão de varredura ao abrir a tela (era true)
  introDuration = 1.5,
  paused = false,
  className = '',
  style
}: MicroSlatsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const settingsRef = useRef<Settings | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);

  const base = SWELL_PRESETS[preset] || SWELL_PRESETS.swell;
  const pick = <K extends keyof WaveValues>(value: WaveValues[K] | undefined, key: K): WaveValues[K] =>
    value === undefined || value === null ? base[key] : value;

  const colors = useMemo(
    () => ({
      color: parseColor(color, [0.66, 0.33, 0.97, 1]),
      glintColor: parseColor(glintColor, [1, 1, 1, 1]),
      backgroundColor: parseColor(backgroundColor, [0, 0, 0, 1])
    }),
    [color, glintColor, backgroundColor]
  );

  useEffect(() => {
    settingsRef.current = {
      ...colors,
      slatWidth,
      slatHeight,
      gap,
      roundness,
      scale: pick(scale, 'scale'),
      speed: pick(speed, 'speed'),
      direction: pick(direction, 'direction'),
      chop: pick(chop, 'chop'),
      stretch: pick(stretch, 'stretch'),
      glint: pick(glint, 'glint'),
      contrast: pick(contrast, 'contrast'),
      perspective: pick(perspective, 'perspective'),
      fog: pick(fog, 'fog'),
      interactive,
      cursorStrength,
      cursorSize,
      swirl,
      trail,
      lean,
      intro,
      introDuration,
      paused
    };
    wakeRef.current?.();
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const renderer = new Renderer({ alpha: true, premultipliedAlpha: true, antialias: false, depth: false });
    const gl = renderer.gl;
    if (!renderer.isWebgl2) {
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return undefined;
    }
    gl.clearColor(0, 0, 0, 0);
    const canvas = gl.canvas;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.setAttribute('aria-hidden', 'true');
    container.appendChild(canvas);

    const geometry = new Triangle(gl);
    const blank = new Texture(gl);
    const floatTargets = !!(
      gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')
    );

    const dispose = (target: RenderTarget) => {
      gl.deleteFramebuffer(target.buffer);
      gl.deleteTexture(target.texture.texture);
    };

    let fieldTarget = new RenderTarget(gl, {
      width: 1,
      height: 1,
      depth: false,
      minFilter: gl.NEAREST,
      magFilter: gl.NEAREST
    });

    const fieldUniforms = {
      uSize: { value: [1, 1] },
      uGrid: { value: [1, 1, 1, 1] },
      uOrigin: { value: [0, 0] },
      uSlat: { value: [1, 1] },
      uTime: { value: 0 },
      uScale: { value: 1 },
      uDirection: { value: 0 },
      uChop: { value: 0.5 },
      uStretch: { value: 0.3 },
      uGlint: { value: 1 },
      uContrast: { value: 1 },
      uPerspective: { value: 0.7 },
      uFog: { value: 0.5 },
      uIntro: { value: 0 },
      tVelocity: { value: blank },
      tInk: { value: blank },
      uFluidTexel: { value: [1, 1] },
      uFluid: { value: 0 },
      uInk: { value: 1 },
      uLean: { value: 0.5 }
    };
    const fieldMesh = new Mesh(gl, {
      geometry,
      program: new Program(gl, {
        vertex: passVertex,
        fragment: fieldFragment,
        uniforms: fieldUniforms,
        depthTest: false,
        depthWrite: false
      })
    });

    const slatUniforms = {
      tField: { value: fieldTarget.texture },
      uSize: { value: [1, 1] },
      uDpr: { value: 1 },
      uGrid: { value: [1, 1, 1, 1] },
      uOrigin: { value: [0, 0] },
      uSlat: { value: [1, 1] },
      uRound: { value: 1 },
      uTilt: { value: 0 },
      uColor: { value: [1, 1, 1] },
      uGlintColor: { value: [1, 1, 1] },
      uBackground: { value: [0, 0, 0, 1] }
    };
    const slatMesh = new Mesh(gl, {
      geometry,
      program: new Program(gl, {
        vertex: passVertex,
        fragment: slatFragment,
        uniforms: slatUniforms,
        depthTest: false,
        depthWrite: false
      })
    });

    const fluidTexel = { value: [1, 1] };
    const fluidPass = (fragment: string, uniforms: Record<string, { value: unknown }>) =>
      new Mesh(gl, {
        geometry,
        program: new Program(gl, {
          vertex: fluidVertex,
          fragment,
          uniforms: { uTexel: fluidTexel, ...uniforms },
          depthTest: false,
          depthWrite: false
        })
      });
    const splatPass = fluidPass(splatFragment, {
      uTarget: { value: blank },
      uAspect: { value: 1 },
      uPoint: { value: [0, 0] },
      uValue: { value: [0, 0, 0] },
      uRadius: { value: 0.01 }
    });
    const curlPass = fluidPass(curlFragment, { uVelocity: { value: blank } });
    const vorticityPass = fluidPass(vorticityFragment, {
      uVelocity: { value: blank },
      uCurl: { value: blank },
      uSwirl: { value: 20 },
      uDt: { value: 0.016 }
    });
    const divergencePass = fluidPass(divergenceFragment, { uVelocity: { value: blank } });
    const pressurePass = fluidPass(pressureFragment, { uPressure: { value: blank }, uDivergence: { value: blank } });
    const projectPass = fluidPass(projectFragment, { uPressure: { value: blank }, uVelocity: { value: blank } });
    const advectPass = fluidPass(advectFragment, {
      uVelocity: { value: blank },
      uSource: { value: blank },
      uDt: { value: 0.016 },
      uFade: { value: 1 }
    });
    const scalePass = fluidPass(scaleFragment, { uSource: { value: blank }, uValue: { value: 0 } });

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let width = 1;
    let height = 1;
    let raf = 0;
    let last = performance.now();
    let time = 0;
    let introClock = 0;
    let visible = true;
    let alive = true;
    let fluid: Fluid | null = null;
    let fluidUntil = 0;
    let fluidDirty = false;
    let splashTurn = 0;
    const splats: Splat[] = [];
    const pointer = { x: 0, y: 0, tracked: false };

    const run = (mesh: Mesh, target?: RenderTarget) => renderer.render({ scene: mesh, target, clear: false });

    const floatTarget = (w: number, h: number) =>
      new RenderTarget(gl, {
        width: w,
        height: h,
        depth: false,
        type: (gl as unknown as WebGL2RenderingContext).HALF_FLOAT,
        format: gl.RGBA,
        internalFormat: (gl as unknown as WebGL2RenderingContext).RGBA16F,
        minFilter: gl.LINEAR,
        magFilter: gl.LINEAR
      });

    const swapPair = (w: number, h: number): Pair => ({
      read: floatTarget(w, h),
      write: floatTarget(w, h),
      swap() {
        const next = this.read;
        this.read = this.write;
        this.write = next;
      }
    });

    const disposeFluid = () => {
      if (!fluid) return;
      [fluid.velocity, fluid.ink, fluid.pressure].forEach(pair => {
        dispose(pair.read);
        dispose(pair.write);
      });
      dispose(fluid.divergence);
      dispose(fluid.curl);
      fluid = null;
    };

    const buildFluid = () => {
      if (!floatTargets) return;
      const aspect = width / height;
      const w = Math.max(8, Math.round(aspect >= 1 ? FLUID_SIZE * aspect : FLUID_SIZE));
      const h = Math.max(8, Math.round(aspect >= 1 ? FLUID_SIZE : FLUID_SIZE / aspect));
      if (fluid && fluid.width === w && fluid.height === h) return;
      disposeFluid();
      fluid = {
        width: w,
        height: h,
        velocity: swapPair(w, h),
        ink: swapPair(w, h),
        pressure: swapPair(w, h),
        divergence: floatTarget(w, h),
        curl: floatTarget(w, h)
      };
      fluidTexel.value = [1 / w, 1 / h];
    };

    const resize = () => {
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      renderer.dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(PIXEL_BUDGET / (width * height)));
      renderer.setSize(width, height);
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      buildFluid();
      start();
    };

    const layout = (s: Settings): GridLayout => {
      const slatW = clamp(s.slatWidth, 1, 64);
      const slatH = clamp(s.slatHeight, 2, 240);
      const gapSize = clamp(s.gap, 0, 64);
      const pitchX = slatW + gapSize;
      const pitchY = slatH + gapSize;
      const cols = Math.min(2048, Math.ceil((width + gapSize) / pitchX) + 1);
      const rows = Math.min(2048, Math.ceil((height + gapSize) / pitchY) + 1);
      const originX = (width - (cols * pitchX - gapSize)) / 2;
      const originY = (height - (rows * pitchY - gapSize)) / 2;
      if (fieldTarget.width !== cols || fieldTarget.height !== rows) {
        dispose(fieldTarget);
        fieldTarget = new RenderTarget(gl, {
          width: cols,
          height: rows,
          depth: false,
          minFilter: gl.NEAREST,
          magFilter: gl.NEAREST
        });
        slatUniforms.tField.value = fieldTarget.texture;
      }
      const tilt = Math.min(0.42, Math.asin(clamp((pitchX * 1.5 - slatW * 0.5) / (slatH * 0.5), 0, 1)));
      return { slatW, slatH, tilt, grid: [cols, rows, pitchX, pitchY], origin: [originX, originY] };
    };

    const splat = (pair: Pair, point: number[], value: number[], radius: number) => {
      const u = splatPass.program.uniforms;
      u.uTarget.value = pair.read.texture;
      u.uAspect.value = width / height;
      u.uPoint.value = point;
      u.uValue.value = value;
      u.uRadius.value = radius;
      run(splatPass, pair.write);
      pair.swap();
    };

    const stepFluid = (f: Fluid, dt: number, s: Settings) => {
      if (s.swirl > 0) {
        curlPass.program.uniforms.uVelocity.value = f.velocity.read.texture;
        run(curlPass, f.curl);

        const vorticity = vorticityPass.program.uniforms;
        vorticity.uVelocity.value = f.velocity.read.texture;
        vorticity.uCurl.value = f.curl.texture;
        vorticity.uSwirl.value = clamp(s.swirl, 0, 2) * 40;
        vorticity.uDt.value = dt;
        run(vorticityPass, f.velocity.write);
        f.velocity.swap();
      }

      divergencePass.program.uniforms.uVelocity.value = f.velocity.read.texture;
      run(divergencePass, f.divergence);

      scalePass.program.uniforms.uSource.value = f.pressure.read.texture;
      scalePass.program.uniforms.uValue.value = 0.8;
      run(scalePass, f.pressure.write);
      f.pressure.swap();

      pressurePass.program.uniforms.uDivergence.value = f.divergence.texture;
      for (let i = 0; i < PRESSURE_STEPS; i++) {
        pressurePass.program.uniforms.uPressure.value = f.pressure.read.texture;
        run(pressurePass, f.pressure.write);
        f.pressure.swap();
      }

      projectPass.program.uniforms.uPressure.value = f.pressure.read.texture;
      projectPass.program.uniforms.uVelocity.value = f.velocity.read.texture;
      run(projectPass, f.velocity.write);
      f.velocity.swap();

      const fade = 1 / clamp(s.trail, 0.1, 10);
      const advect = advectPass.program.uniforms;
      advect.uDt.value = dt;
      advect.uVelocity.value = f.velocity.read.texture;
      advect.uSource.value = f.velocity.read.texture;
      advect.uFade.value = fade * 1.4;
      run(advectPass, f.velocity.write);
      f.velocity.swap();

      advect.uVelocity.value = f.velocity.read.texture;
      advect.uSource.value = f.ink.read.texture;
      advect.uFade.value = fade;
      run(advectPass, f.ink.write);
      f.ink.swap();
    };

    const clearFluid = (f: Fluid) => {
      scalePass.program.uniforms.uValue.value = 0;
      [f.velocity, f.ink, f.pressure].forEach(pair => {
        scalePass.program.uniforms.uSource.value = pair.read.texture;
        run(scalePass, pair.write);
        pair.swap();
      });
    };

    const frame = (now: number) => {
      raf = 0;
      if (!alive) return;
      const s = settingsRef.current;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      if (!s) return;

      if (!s.paused && !reducedMotion) time += dt * s.speed;
      introClock = s.intro && !reducedMotion ? introClock + dt / Math.max(0.2, s.introDuration) : 1;
      const introLinear = Math.min(introClock, 1);
      const introEase =
        introLinear < 0.5 ? 4 * introLinear * introLinear * introLinear : 1 - Math.pow(-2 * introLinear + 2, 3) / 2;

      if (fluid && splats.length) {
        const radius = Math.pow(clamp(s.cursorSize, 4, 600) / height, 2) * 0.35;
        const aspect = width / height;
        for (const [u, v, du, dv, turn] of splats) {
          if (turn === null) {
            splat(fluid.velocity, [u, v], [du * SPLAT_FORCE, dv * SPLAT_FORCE, 0], radius);
            splat(fluid.ink, [u, v], [0.13, 0, 0], radius);
            continue;
          }
          const jet = radius * 0.55;
          const reach = Math.sqrt(jet * 0.5) * 1.9;
          const push = SPLAT_FORCE * 0.08;
          for (let i = 0; i < SPLASH_JETS; i++) {
            const angle = turn + (i / SPLASH_JETS) * Math.PI * 2;
            const dx = Math.cos(angle);
            const dy = Math.sin(angle);
            const point = [u + (dx * reach) / aspect, v + dy * reach];
            const spin = [(dx - dy) * Math.SQRT1_2 * push, (dy + dx) * Math.SQRT1_2 * push, 0];
            splat(fluid.velocity, point, spin, jet);
            splat(fluid.ink, point, [0.75, 0, 0], jet);
          }
          splat(fluid.ink, [u, v], [0.45, 0, 0], radius);
        }
        splats.length = 0;
        fluidDirty = true;
      }
      const fluidActive = fluid !== null && now < fluidUntil;
      if (fluid) {
        if (fluidActive) stepFluid(fluid, Math.min(Math.max(dt, 1 / 240), 1 / 30), s);
        else if (fluidDirty) {
          clearFluid(fluid);
          fluidDirty = false;
        }
      }

      const grid = layout(s);

      fieldUniforms.uSize.value = [width, height];
      fieldUniforms.uGrid.value = grid.grid;
      fieldUniforms.uOrigin.value = grid.origin;
      fieldUniforms.uSlat.value = [grid.slatW, grid.slatH];
      fieldUniforms.uTime.value = time;
      fieldUniforms.uScale.value = s.scale;
      fieldUniforms.uDirection.value = (s.direction * Math.PI) / 180;
      fieldUniforms.uChop.value = clamp(s.chop, 0, 1.5);
      fieldUniforms.uStretch.value = clamp(s.stretch, 0, 0.95);
      fieldUniforms.uGlint.value = Math.max(0, s.glint);
      fieldUniforms.uContrast.value = clamp(s.contrast, 0.2, 4);
      fieldUniforms.uPerspective.value = clamp(s.perspective, 0, 1);
      fieldUniforms.uFog.value = clamp(s.fog, 0, 1);
      fieldUniforms.uIntro.value = introEase;
      fieldUniforms.uFluid.value = fluidActive ? 1 : 0;
      fieldUniforms.tVelocity.value = fluid ? fluid.velocity.read.texture : blank;
      fieldUniforms.tInk.value = fluid ? fluid.ink.read.texture : blank;
      fieldUniforms.uFluidTexel.value = fluidTexel.value;
      fieldUniforms.uInk.value = clamp(s.cursorStrength, 0, 3);
      fieldUniforms.uLean.value = clamp(s.lean, 0, 1);
      renderer.render({ scene: fieldMesh, target: fieldTarget });

      slatUniforms.uSize.value = [width, height];
      slatUniforms.uDpr.value = renderer.dpr;
      slatUniforms.uGrid.value = grid.grid;
      slatUniforms.uOrigin.value = grid.origin;
      slatUniforms.uSlat.value = [grid.slatW, grid.slatH];
      slatUniforms.uRound.value = clamp(s.roundness, 0, 1);
      slatUniforms.uTilt.value = fluidActive && s.lean > 0 ? grid.tilt : 0;
      slatUniforms.uColor.value = s.color.slice(0, 3);
      slatUniforms.uGlintColor.value = s.glintColor.slice(0, 3);
      slatUniforms.uBackground.value = s.backgroundColor;
      renderer.render({ scene: slatMesh });

      const moving = (!s.paused && !reducedMotion && s.speed !== 0) || introClock < 1;
      if (visible && (moving || fluidActive || fluidDirty)) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf || !visible || !alive) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const locate = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const w = Math.max(1, rect.width);
      const h = Math.max(1, rect.height);
      return { x, y, u: x / w, v: 1 - y / h, h, inside: x >= 0 && y >= 0 && x <= w && y <= h };
    };

    const queue = (u: number, v: number, du: number, dv: number, turn: number | null) => {
      if (splats.length > 32) splats.shift();
      splats.push([u, v, du, dv, turn]);
      const s = settingsRef.current;
      fluidUntil = performance.now() + Math.max(1.5, (s ? s.trail : 1.4) * 5) * 1000;
      start();
    };

    const onPointerMove = (e: PointerEvent) => {
      const s = settingsRef.current;
      if (!fluid || !s || !s.interactive || reducedMotion) {
        pointer.tracked = false;
        return;
      }
      const spot = locate(e);
      if (!spot.inside) {
        pointer.tracked = false;
        return;
      }
      if (pointer.tracked && (spot.x !== pointer.x || spot.y !== pointer.y)) {
        queue(spot.u, spot.v, (spot.x - pointer.x) / spot.h, (pointer.y - spot.y) / spot.h, null);
      }
      pointer.x = spot.x;
      pointer.y = spot.y;
      pointer.tracked = true;
    };

    const onPointerDown = (e: PointerEvent) => {
      const s = settingsRef.current;
      if (!fluid || !s || !s.interactive || reducedMotion) return;
      const spot = locate(e);
      if (!spot.inside) return;
      splashTurn += 2.39996;
      queue(spot.u, spot.v, 0, 0, splashTurn);
    };

    const onPointerLeave = () => {
      pointer.tracked = false;
    };

    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) onPointerLeave();
    };

    const onVisibility = () => {
      if (!document.hidden) start();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerout', onPointerOut, { passive: true });
    window.addEventListener('blur', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    intersectionObserver.observe(container);

    wakeRef.current = start;
    resize();

    return () => {
      alive = false;
      visible = false;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      wakeRef.current = null;
      disposeFluid();
      dispose(fieldTarget);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className={`micro-slats ${className}`.trim()} style={style} />;
};

export default MicroSlats;
</file>

<file path="src/components/ui/(graficos)/pie/CustomPieChart.module.css">
.wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 0;
  min-width: 0;
  box-sizing: border-box;
}

/* Sobrescreve a altura fixa inline do wrapper do MUI para distribuir SVG + legenda */
.chart {
  width: 100% !important;
  height: 100% !important;
  max-width: 100%;
  max-height: 100%;
  display: flex !important;
  flex-direction: column !important;
  align-items: center !important;
  justify-content: space-evenly !important;
  font-family: var(--font-sansation), system-ui, sans-serif;
}

/* 1º elemento visual: Gráfico no topo */
.chart :global(svg),
.chart :global(.MuiChartsSurface-root) {
  order: 1 !important;
  flex-shrink: 0;
}

/* 2º elemento visual: Legenda posicionada abaixo do gráfico */
.chart :global(.MuiChartsLegend-root) {
  order: 2 !important;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.2rem;
  flex-shrink: 0;
  box-sizing: border-box;
}

.chart :global(.MuiChartsLegend-item) {
  list-style: none;
  margin: 0;
  padding: 0;
  background: transparent;
}

/* Mini container-25op para cada tópico */
.chart :global(.MuiChartsLegend-series) {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  width: fit-content;
  padding: 0.5rem 1.25rem 0.5rem 0.7rem;
  background-color: rgba(255, 253, 244, 0.25);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: var(--borda);
  box-shadow: var(--sombra, 0px 4px 10px 0px rgba(17, 14, 0, 0.35));
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.chart :global(.MuiChartsLegend-series:hover) {
  transform: translateY(-1px);
  background-color: rgba(255, 253, 244, 0.4);
}

.chart :global(.MuiChartsLegend-mark) {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  flex-shrink: 0;
}

.chart :global(.MuiChartsLegend-label) {
  color: var(--preto, #110e00);
  fill: var(--preto, #110e00);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1rem;
  font-weight: bold;
  text-decoration: none;
  white-space: nowrap;
}

/* Contorno das fatias do gráfico */
.chart :global(.MuiPieArc-root) {
  stroke: transparent !important; /* Use transparent para remover ou var(--roxo-escuro1) para colorir */
  stroke-width: 2px !important;
  transition: opacity 0.2s ease, stroke 0.2s ease;
}

/* Caixa flutuante de hover (Tooltip) */
.chart :global(.MuiChartsTooltip-paper) {
  background-color: rgba(255, 253, 244, 0.88) !important; /* --branco translúcido */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 0.15rem solid var(--roxo-escuro1, #390c88) !important;
  border-radius: var(--borda-menor, 10px) !important;
  box-shadow: var(--sombra, 0px 4px 10px 0px rgba(17, 14, 0, 0.35)) !important;
  font-family: var(--font-sansation), system-ui, sans-serif !important;
}

/* Nome do tópico no Tooltip (ex: "TypeScript") */
.chart :global(.MuiChartsTooltip-labelCell) {
  color: var(--preto, #110e00) !important;
  font-family: var(--font-sansation), system-ui, sans-serif !important;
  font-weight: 700 !important;
}

/* Valor numérico no Tooltip (ex: "25") */
.chart :global(.MuiChartsTooltip-valueCell) {
  color: var(--roxo-escuro1, #390c88) !important;
  font-family: var(--font-chakra-petch), system-ui, sans-serif !important;
  font-weight: 700 !important;
}

/* Compactação proporcional em notebooks de menor altura */
@media (max-height: 860px) {
  .chart :global(.MuiChartsLegend-root) {
    gap: 0.5rem;
    padding: 0.25rem;
  }

  .chart :global(.MuiChartsLegend-series) {
    gap: 0.45rem;
    padding: 0.32rem 0.95rem 0.32rem 0.55rem;
  }

  .chart :global(.MuiChartsLegend-mark) {
    width: 16px;
    height: 16px;
  }

  .chart :global(.MuiChartsLegend-label) {
    font-size: 0.92rem;
  }
}
</file>

<file path="src/components/ui/(graficos)/pie/CustomPieChart.tsx">
"use client";

import React, { useEffect, useRef, useState } from "react";
import { PieChart } from "@mui/x-charts/PieChart";
import styles from "./CustomPieChart.module.css";

export interface PieDataItem {
  id: string | number;
  value: number;
  label: string;
  color?: string;
}

interface CustomPieChartProps {
  data: PieDataItem[];
  width?: number;
  height?: number;
  hideLegend?: boolean;
}

const SKAL4BLE_COLORS = [
  "#390c88", // --roxo-escuro1
  "#710ec8", // --roxo-escuro3
  "#f9ee72", // --amarelo1
  "#1cda88", // --verde
  "#9660e0", // --roxo-claro1
  "#f2381f", // --vermelho
];

export function CustomPieChart({
  data,
  width,
  height,
  hideLegend = false,
}: CustomPieChartProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 360, height: 320 });

  useEffect(() => {
    const element = wrapperRef.current;
    if (!element) return;

    const updateSize = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setContainerSize({
          width: Math.floor(rect.width),
          height: Math.floor(rect.height),
        });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const availableWidth = width ?? containerSize.width;
  const availableHeight = height ?? containerSize.height;

  // Reserva a altura real ocupada pelas linhas de pílulas da legenda
  const isCompact = availableHeight < 420;
  const legendRows = hideLegend ? 0 : Math.max(1, Math.ceil(data.length / 2));
  const legendHeight = hideLegend
    ? 0
    : legendRows * (isCompact ? 38 : 48) + (legendRows - 1) * 10 + 16;

  // Desconta a legenda e calcula o raio máximo que cabe sem estourar
  const maxSvgHeight = Math.max(110, availableHeight - legendHeight - 8);
  const maxRadius = Math.min(
    (availableWidth - 16) / 2,
    (maxSvgHeight - 8) / 2
  );

  const outerRadius = Math.max(64, Math.min(165, Math.floor(maxRadius)));
  const innerRadius = Math.max(26, Math.round(outerRadius * 0.36));
  const pieSvgHeight = outerRadius * 2 + 12;

  const formattedData = data.map((item, index) => ({
    ...item,
    color: item.color ?? SKAL4BLE_COLORS[index % SKAL4BLE_COLORS.length],
  }));

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <PieChart
        className={styles.chart}
        width={availableWidth}
        height={pieSvgHeight}
        hideLegend={hideLegend}
        margin={{ top: 6, right: 6, bottom: 6, left: 6 }}
        series={[
          {
            data: formattedData,
            labelMarkType: "circle",
            innerRadius,
            outerRadius,
            paddingAngle: 3,
            cornerRadius: 5,
            startAngle: 0,
            endAngle: 360,
            highlightScope: { fade: "global", highlight: "item" },
          },
        ]}
        slotProps={{
          legend: {
            direction: "horizontal",
            position: { vertical: "bottom", horizontal: "center" },
          },
          tooltip: {
            disablePortal: true,
          },
        }}
      />
    </div>
  );
}
</file>

<file path="src/components/ui/(listas)/lista-funcionarios/lista.module.css">
.avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
  flex-shrink: 0;
}

.avatarInitials {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fffdf4;
  font-weight: 700;
  font-size: 0.95rem;
  letter-spacing: 0.03em;
  user-select: none;
}

/* Expande 0.75rem à esquerda para a sombra não ser cortada pelo overflow */
.wrapper {
  display: flex;
  flex-direction: column;
  width: calc(100% + 0.75rem);
  margin-left: -0.75rem;
  height: 100%;
  overflow: hidden;
}

/* 1ª coluna rente à esquerda, botões rentes à direita e colunas centrais espaçadas por igual */
.headerGrid,
.rowCard {
  display: grid;
  grid-template-columns: 1.15fr 1fr 1fr minmax(9.5rem, 1.15fr) minmax(5.5rem, 0.55fr);
  align-items: center;
  justify-items: center;
  text-align: center;
  gap: 1.2rem;
}

/* Evita quebra de linha nos cabeçalhos e textos dos cards */
.headerGrid > *,
.rowCard > * {
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Compensa o padding lateral do scrollContainer + card + barra de rolagem */
.headerGrid {
  padding: 0 3.375rem 0.75rem 2.25rem;
  color: var(--roxo-escuro1, #390c88);
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: 1.3rem;
  margin-left: 2%;
}

/* Alinha o título "Nome" exatamente acima do texto do nome, encostado no início da linha */
.headerGrid > :first-child {
  justify-self: start;
  text-align: left;
  padding-left: calc(48px + 0.75rem);
  box-sizing: border-box;
}

.scrollContainer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0.25rem 1.25rem 1rem 0.75rem;
}

.rowCard {
  background-color: var(--branco, #fffdf4);
  color: var(--preto, #110e00);
  border-radius: var(--borda, 20px);
  padding: 0.8rem 1.5rem;
  box-shadow: var(--sombra);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1rem;
  transition: transform 0.15s ease;
}

.rowCard:hover {
  transform: translateY(-2px);
}

/* Avatar + nome ancorados no início (esquerda) do card */
.nameCell {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  justify-self: start;
  gap: 0.75rem;
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
}

.avatar {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 50%;
  object-fit: cover;
  background-color: var(--roxo-claro3, #e5dcf9);
}

.name {
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Botões fixados no fim (direita) do card */
.cardActions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  justify-self: end;
  gap: 0.5rem;
  overflow: visible;
}

.actionIconBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--roxo-escuro1);
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.actionIconBtn:hover {
  transform: translateY(-2px) scale(1.06);
  background-color: var(--roxo-escuro2);
}

.actionIconBtn:active {
  background-color: var(--preto);
}

.actionIconBtn img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}

.selectedCard {
  outline: 2px solid var(--roxo-escuro1, #390c88);
  background-color: var(--roxo-claro3, #f3eefc);
}

.emptyState {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 150px;
    color: var(--text-secondary, #888);
    text-align: center;
}
</file>

<file path="src/components/ui/(listas)/lista-funcionarios/lista.tsx">
"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./lista.module.css";
import { Usuario } from "@/src/@types/usuario";

type MemberItem = Usuario & {
  avatarUrl?: string | null;
  fotoPerfil?: string | null;
  emailGithub?: string | null;
  emailGit?: string | null;
  nomeGithub?: string | null;
  canTeach?: boolean;
  aptoEnsinar?: boolean;
  aptoAEnsinar?: boolean;
  train?: string;
};

interface ListaFProps {
  members: MemberItem[];
  onSelectMember?: (member: MemberItem) => void;
  selectedMemberId?: Usuario["usuarioId"] | null;
  selectedMemberIds?: string[];
  onToggleMember?: (memberId: string) => void;
}

const AVATAR_COLORS = [
  "#5E35B1",
  "#1E88E5",
  "#00897B",
  "#D81B60",
  "#8E24AA",
  "#3949AB",
  "#039BE5",
  "#6D4C41",
];

function getInitials(name?: string | null): string {
  if (!name?.trim()) return "?";

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getAvatarColor(seed?: string | null): string {
  const text = seed || "default";
  let hash = 0;

  for (let i = 0; i < text.length; i += 1) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }

  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function obterTextoRelacionamento(valor: unknown): string {
  if (typeof valor === "string") {
    return valor.trim() || "Não definido";
  }

  if (valor && typeof valor === "object") {
    if ("nomeCargo" in valor) {
      return String(valor.nomeCargo || "Não definido");
    }

    if ("nomeAtuacao" in valor) {
      return String(valor.nomeAtuacao || "Não definido");
    }

    if ("nome" in valor) {
      return String(valor.nome || "Não definido");
    }
  }

  return "Não definido";
}

function obterAptidaoEnsinar(member: MemberItem): string {
  if (typeof member.train === "string" && member.train.trim()) {
    return member.train;
  }

  const apto =
    member.canTeach ??
    member.aptoEnsinar ??
    member.aptoAEnsinar;

  if (typeof apto === "boolean") {
    return apto ? "Sim" : "Não";
  }

  return "Não informado";
}

function obterEmailGithub(member: MemberItem): string {
  return (
    member.emailGithub ||
    member.emailGit ||
    member.emailPessoal ||
    "Não informado"
  );
}

function MemberAvatar({ member }: { member: MemberItem }) {
  const [imgError, setImgError] = useState(false);

  const imagem =
    member.avatarUrl ||
    member.fotoPerfil ||
    member.imagem ||
    "";

  if (imagem.trim() && !imgError) {
    return (
      <img
        src={imagem}
        alt={`Foto de ${member.nomeUsuario || "funcionário"}`}
        className={styles.avatar}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <span
      className={`${styles.avatar} ${styles.avatarInitials}`}
      style={{
        backgroundColor: getAvatarColor(
          String(member.usuarioId || member.nomeUsuario || "default")
        ),
      }}
      aria-label={`Iniciais de ${member.nomeUsuario || "funcionário"}`}
    >
      {getInitials(member.nomeUsuario)}
    </span>
  );
}

export const ListaF: React.FC<ListaFProps> = ({
  members,
  onSelectMember,
  selectedMemberId,
  selectedMemberIds,
  onToggleMember,
}) => {
  const isClickable = Boolean(onToggleMember || onSelectMember);

  const isMemberSelected = (memberId: string) => {
    if (Array.isArray(selectedMemberIds)) {
      return selectedMemberIds.includes(memberId);
    }

    return String(selectedMemberId ?? "") === String(memberId);
  };

  const handleCardClick = (member: MemberItem) => {
    if (onToggleMember) {
      onToggleMember(String(member.usuarioId));
    }

    onSelectMember?.(member);
  };

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.headerGrid}
        style={{
          gridTemplateColumns:
            "minmax(210px, 1.5fr) repeat(4, minmax(120px, 1fr)) 88px",
          minWidth: "850px",
        }}
      >
        <span>Nome</span>
        <span>Cargo</span>
        <span>Atuação / Afinidade</span>
        <span>Email GitHub</span>
        <span>Aptidão p/ ensinar</span>
        <span />
      </div>

      <div className={styles.scrollContainer}>
        {members.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Nenhum funcionário encontrado.</p>
          </div>
        ) : (
          members.map((member) => {
            const memberId = String(member.usuarioId);
            const isSelected = isMemberSelected(memberId);

            const nomeCargo = obterTextoRelacionamento(member.cargo);
            const nomeAtuacao = obterTextoRelacionamento(member.atuacao);
            const emailGithub = obterEmailGithub(member);

            return (
              <article
                key={memberId}
                onClick={() => handleCardClick(member)}
                onKeyDown={(event) => {
                  if (
                    isClickable &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    handleCardClick(member);
                  }
                }}
                role={isClickable ? "button" : undefined}
                tabIndex={isClickable ? 0 : undefined}
                aria-pressed={isClickable ? isSelected : undefined}
                className={`${styles.rowCard} ${isSelected ? styles.selectedCard : ""
                  }`}
                style={{
                  cursor: isClickable ? "pointer" : "default",
                  gridTemplateColumns:
                    "minmax(210px, 1.5fr) repeat(4, minmax(120px, 1fr)) 88px",
                  minWidth: "850px",
                }}
              >
                <div className={styles.nameCell}>
                  <MemberAvatar member={member} />

                  <span className={styles.name}>
                    {member.nomeUsuario || "Sem nome"}
                  </span>
                </div>

                <span>{nomeCargo}</span>

                <span>{nomeAtuacao}</span>

                <span title={emailGithub}>
                  {emailGithub}
                </span>

                <span>{obterAptidaoEnsinar(member)}</span>

                <div
                  className={styles.cardActions}
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                >
                  <Link
                    href={`/DetalhesFuncionario/${memberId}`}
                    className={styles.actionIconBtn}
                    title="Detalhes do funcionário"
                    aria-label="Detalhes do funcionário"
                  >
                    <img src="/icon/IDetalhes.svg" alt="" />
                  </Link>

                  <Link
                    href={`/TrilhaFuncionario?usuarioId=${memberId}`}
                    className={styles.actionIconBtn}
                    title="Trilha de gameficação do funcionário"
                    aria-label="Trilha de gameficação do funcionário"
                  >
                    <img src="/icon/ITreinoW.svg" alt="" />
                  </Link>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
</file>

<file path="src/components/ui/(listas)/lista-projetos/lista.module.css">
/* Expande 0.75rem à esquerda para a sombra não ser cortada pelo overflow */
.wrapper {
  display: flex;
  flex-direction: column;
  width: calc(100% + 0.75rem);
  margin-left: -0.75rem;
  height: 100%;
  overflow: hidden;
}

.statusBadge {
  display: inline-block;
  padding-bottom: 0.15rem;
  border-bottom: 2px solid transparent;
  font-weight: 600;
}

/* Em Andamento -> tom de roxo/azul suave */
.statusEmAndamento {
  border-bottom-color: rgba(57, 12, 136, 0.55);
}

/* Concluído -> verde discreto */
.statusConcluido {
  border-bottom-color: rgba(22, 163, 74, 0.65);
}

/* Atrasado -> vermelho/âmbar discreto */
.statusAtrasado {
  border-bottom-color: rgba(220, 38, 38, 0.65);
}

/* Outros status -> cinza/roxo bem sutil */
.statusNeutro {
  border-bottom-color: rgba(17, 14, 0, 0.25);
}

/* 1ª coluna rente à esquerda, botões rentes à direita e colunas centrais distribuídas por igual */
.headerGrid,
.rowCard {
  display: grid;
  grid-template-columns: 1.35fr 0.95fr 0.95fr minmax(10.5rem, 1.15fr) 0.95fr 1.05fr minmax(5.5rem, 0.75fr);
  align-items: center;
  justify-items: center;
  text-align: center;
  gap: 1rem;
}

/* Evita quebra de linha nos cabeçalhos e textos dos cards */
.headerGrid > *,
.rowCard > * {
  max-width: 100%;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Compensa o padding lateral do scrollContainer + borda/padding do card + barra de rolagem */
.headerGrid {
  padding: 0 3.575rem 0.75rem 2.45rem;
  color: var(--roxo-escuro1, #390c88);
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: 1.1rem;
}

/* Alinha "Nome" e o título do projeto rentes ao início (esquerda) da linha */
.headerGrid > :first-child,
.rowCard > :first-child {
  justify-self: start;
  text-align: left;
  width: 100%;
}

.scrollContainer {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 0.25rem 1.25rem 1rem 0.75rem;
}

.rowCard {
  background-color: var(--branco, #fffdf4);
  color: var(--preto, #110e00);
  border-radius: var(--borda, 20px);
  border: 0.2rem solid transparent;
  padding: 0.9rem 1.5rem;
  box-shadow: var(--sombra);
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 1rem;
  transition: transform 0.15s ease, border-color 0.15s ease;
}

.rowCard:hover {
  transform: translateY(-2px);
}

.name {
  font-weight: 700;
}

.selectedCard {
  border-color: var(--roxo-escuro1, #390c88);
}

/* Botões fixados no fim (direita) do card */
.cardActions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  justify-self: end;
  gap: 0.5rem;
  overflow: visible;
}

.actionIconBtn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--roxo-escuro1);
  transition: transform 0.15s ease, background-color 0.15s ease;
}

.actionIconBtn:hover {
  transform: translateY(-2px) scale(1.06);
  background-color: var(--roxo-escuro2);
}

.actionIconBtn:active {
  background-color: var(--preto);
}

.actionIconBtn img {
  width: 24px;
  height: 24px;
  object-fit: contain;
}
</file>

<file path="src/components/ui/(listas)/lista-projetos/lista.tsx">
import React from "react";
import styles from "./lista.module.css";
import { Projeto } from "@/src/@types/projeto";
import Link from "next/link";

export type ProjectType = "Eficiência" | "Nivelamento";
export type ProjectStatus = "Em Andamento" | "Atrasado" | "Concluído";

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  deadline: string;
  collaboratorsCount: number;
  type: ProjectType;
  status: ProjectStatus;
}

interface ListaPProps {
  projects: Projeto[];
  onSelectProject?: (project: Projeto) => void;
  selectedProjectId?: string | null;
}

export function ListaP({
  projects,
  onSelectProject,
  selectedProjectId,
}: ListaPProps) {
  const formatarData = (data: string | Date | null | undefined) => {
    if (!data) return "N/A";

    const dataFormatada = new Date(data);

    if (isNaN(dataFormatada.getTime())) return "N/A";

    return dataFormatada.toLocaleDateString("pt-BR");
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerGrid}>
        <span>Nome</span>
        <span>Criação</span>
        <span>Prazo</span>
        <span>N° de Colaboradores</span>
        <span>Tipo</span>
        <span>Status</span>
      </div>

      <div className={styles.scrollContainer}>
        {projects.length === 0 ? (
          <div className={styles.rowCard}>
            <span>Nenhum projeto encontrado.</span>
          </div>
        ) : (
          projects.map((project) => {
            const isSelected =
              selectedProjectId === project.projetoId;

            return (
              <div
                key={project.projetoId}
                onClick={() => onSelectProject?.(project)}
                className={`${styles.rowCard} ${
                  isSelected ? styles.selectedCard : ""
                }`}
                style={{
                  cursor: onSelectProject ? "pointer" : "default",
                }}
              >
                <strong className={styles.name}>
                  {project.nome || "Sem nome"}
                </strong>

                <span>
                  {formatarData(project.dataCriacao)}
                </span>

                <span>
                  {formatarData(project.prazo)}
                </span>

                <span>
                  {project.quantidadeColaboradores ?? 0}
                </span>

                <span>
                  {project.nomeTipo || "N/A"}
                </span>

                <span>
                  {project.status || "N/A"}
                </span>

                <div
                  className={styles.cardActions}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Detalhes do projeto */}
                  <Link
                    href={`/DetalhesProjeto/${project.projetoId}`}
                    className={styles.actionIconBtn}
                    title="Detalhes do projeto"
                    aria-label="Detalhes do projeto"
                  >
                    <img
                      src="/icon/IDetalhes.svg"
                      alt=""
                    />
                  </Link>

                  {/* Documentação do projeto */}
                  <Link
                    href={`/projetos/documentacao/${project.projetoId}`}
                    className={styles.actionIconBtn}
                    title="Documentação do projeto"
                    aria-label="Documentação do projeto"
                  >
                    <img
                      src="/icon/IDocumentacao.svg"
                      alt=""
                    />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
</file>

<file path="src/components/ui/api-status/ApiStatusState.tsx">
"use client";

import React from "react";

interface ApiStatusStateProps {
  loading?: boolean;
  error?: string | null;
  loadingText?: string;
  onRetry?: () => void;
}

export function ApiStatusState({
  loading = false,
  error = null,
  loadingText = "Carregando projetos",
  onRetry,
}: ApiStatusStateProps) {
  if (!loading && !error) return null;

  if (loading) {
    return (
      <div
        key="api-loading"
        className="panel-enter flex flex-col items-start justify-center gap-3 py-4"
        role="status"
        aria-live="polite"
      >
        <p className="api-status-text api-status-loading api-status-dots">
          {loadingText}
        </p>
      </div>
    );
  }

  return (
    <div
      key="api-error"
      className="panel-enter flex flex-col items-start justify-center gap-4 py-4"
      role="alert"
      aria-live="assertive"
    >
      <p className="api-status-text">{error}</p>

      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="big-button"
          style={{ width: "fit-content", padding: "0.55rem 1.5rem" }}
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}
</file>

<file path="src/components/ui/background/MicroSlatsBackground.tsx">
'use client';

import React, { useEffect, useState } from 'react';
import MicroSlats from '../../ReactBits/MicroSlats';

export default function MicroSlatsBackground({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-dvh w-full bg-[#000000] text-white overflow-x-clip isolate">
      {/* Camada do Canvas */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        {mounted && <MicroSlats className="w-full h-full" />}
      </div>

      {/* Conteúdo sobreposto */}
      <div className="relative z-10 min-h-dvh w-full">
        {children}
      </div>
    </div>
  );
}
</file>

<file path="src/components/ui/date/CustomDatePicker.tsx">
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Calendar, ChevronDown, ChevronUp } from "lucide-react";

interface CustomDatePickerProps {
  id?: string;
  name?: string;
  value: string; // Formato "YYYY-MM-DD" ou ""
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  minDate?: string; // Formato "YYYY-MM-DD"
  maxDate?: string; // Formato "YYYY-MM-DD"
}

interface PopoverCoords {
  top: number;
  left: number;
  width: number;
}

const WEEKDAYS_PT = ["D", "S", "T", "Q", "Q", "S", "S"];
const POPOVER_WIDTH = 276;
const POPOVER_ESTIMATED_HEIGHT = 292;
const VIEWPORT_MARGIN = 12;
const GAP = 6;

function parseIsoDate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const date = new Date(year, month, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

function toIsoDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatBrDate(iso: string): string {
  const parsed = parseIsoDate(iso);
  if (!parsed) return "";
  const d = String(parsed.getDate()).padStart(2, "0");
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const y = parsed.getFullYear();
  return `${d}/${m}/${y}`;
}

export function CustomDatePicker({
  id,
  name,
  value,
  onChange,
  placeholder = "dd/mm/aaaa",
  required = false,
  minDate,
  maxDate,
}: CustomDatePickerProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const selectedDate = useMemo(() => parseIsoDate(value), [value]);
  const minParsed = useMemo(() => (minDate ? parseIsoDate(minDate) : null), [minDate]);
  const maxParsed = useMemo(() => (maxDate ? parseIsoDate(maxDate) : null), [maxDate]);

  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [clientTodayIso, setClientTodayIso] = useState<string>("");
  const [viewYear, setViewYear] = useState<number>(() =>
    selectedDate ? selectedDate.getFullYear() : 2026
  );
  const [viewMonth, setViewMonth] = useState<number>(() =>
    selectedDate ? selectedDate.getMonth() : 0
  );
  const [coords, setCoords] = useState<PopoverCoords>({
    top: 0,
    left: 0,
    width: POPOVER_WIDTH,
  });

  useEffect(() => {
    setMounted(true);
    const now = new Date();
    setClientTodayIso(toIsoDate(now));
    if (!selectedDate) {
      setViewYear(now.getFullYear());
      setViewMonth(now.getMonth());
    }
  }, []);

  useEffect(() => {
    if (selectedDate) {
      setViewYear(selectedDate.getFullYear());
      setViewMonth(selectedDate.getMonth());
    }
  }, [selectedDate]);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const rect = trigger.getBoundingClientRect();
    const popoverHeight = popoverRef.current?.offsetHeight || POPOVER_ESTIMATED_HEIGHT;
    const width = Math.min(POPOVER_WIDTH, window.innerWidth - VIEWPORT_MARGIN * 2);

    let left = rect.left;
    if (left + width > window.innerWidth - VIEWPORT_MARGIN) {
      left = window.innerWidth - VIEWPORT_MARGIN - width;
    }
    if (left < VIEWPORT_MARGIN) {
      left = VIEWPORT_MARGIN;
    }

    const spaceBelow = window.innerHeight - rect.bottom - VIEWPORT_MARGIN;
    const spaceAbove = rect.top - VIEWPORT_MARGIN;

    let top: number;
    if (spaceBelow >= popoverHeight + GAP) {
      top = rect.bottom + GAP;
    } else if (spaceAbove >= popoverHeight + GAP) {
      top = rect.top - popoverHeight - GAP;
    } else {
      top = Math.max(
        VIEWPORT_MARGIN,
        Math.min(
          rect.bottom + GAP,
          window.innerHeight - popoverHeight - VIEWPORT_MARGIN
        )
      );
    }

    setCoords({ top, left, width });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    updatePosition();
    const rafId = requestAnimationFrame(updatePosition);

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideWrapper = wrapperRef.current?.contains(target);
      const insidePopover = popoverRef.current?.contains(target);
      if (!insideWrapper && !insidePopover) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, updatePosition]);

  const monthTitle = useMemo(() => {
    const formatter = new Intl.DateTimeFormat("pt-BR", {
      month: "long",
      year: "numeric",
    });
    return formatter.format(new Date(viewYear, viewMonth, 1));
  }, [viewYear, viewMonth]);

  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstOfMonth.getDay(); // 0 = Domingo
    const gridStart = new Date(viewYear, viewMonth, 1 - startWeekday);

    return Array.from({ length: 42 }, (_, idx) => {
      const current = new Date(
        gridStart.getFullYear(),
        gridStart.getMonth(),
        gridStart.getDate() + idx
      );
      const iso = toIsoDate(current);
      const isOutsideMonth = current.getMonth() !== viewMonth;
      const isSelected = value === iso;
      const isToday = Boolean(clientTodayIso) && clientTodayIso === iso;

      const isBeforeMin = minParsed ? current < minParsed : false;
      const isAfterMax = maxParsed ? current > maxParsed : false;
      const isDisabled = isBeforeMin || isAfterMax;

      return {
        key: iso,
        day: current.getDate(),
        iso,
        isOutsideMonth,
        isSelected,
        isToday,
        isDisabled,
      };
    });
  }, [viewYear, viewMonth, value, minParsed, maxParsed, clientTodayIso]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (iso: string, disabled: boolean) => {
    if (disabled) return;
    onChange(iso);
    setIsOpen(false);
  };

  const handleToday = () => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (
      (minParsed && todayStart < minParsed) ||
      (maxParsed && todayStart > maxParsed)
    ) {
      return;
    }
    const iso = toIsoDate(todayStart);
    setClientTodayIso(iso);
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    onChange(iso);
    setIsOpen(false);
  };

  const handleClear = () => {
    onChange("");
    setIsOpen(false);
  };

  const formattedValue = formatBrDate(value);

  const popoverContent = isOpen ? (
    <div
      ref={popoverRef}
      role="dialog"
      aria-label="Selecionar data"
      className="datepicker-popover"
      style={{
        top: `${coords.top}px`,
        left: `${coords.left}px`,
        width: `${coords.width}px`,
      }}
    >
      <div className="datepicker-header">
        <span className="datepicker-month-label">{monthTitle}</span>
        <div className="datepicker-nav-group">
          <button
            type="button"
            onClick={handlePrevMonth}
            aria-label="Mês anterior"
            className="datepicker-nav-btn"
          >
            <ChevronUp size={15} />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            aria-label="Próximo mês"
            className="datepicker-nav-btn"
          >
            <ChevronDown size={15} />
          </button>
        </div>
      </div>

      <div className="datepicker-weekdays">
        {WEEKDAYS_PT.map((label, index) => (
          <span key={`${label}-${index}`} className="datepicker-weekday">
            {label}
          </span>
        ))}
      </div>

      <div className="datepicker-grid">
        {calendarDays.map((item) => (
          <button
            key={item.key}
            type="button"
            disabled={item.isDisabled}
            onClick={() => handleSelectDay(item.iso, item.isDisabled)}
            className={[
              "datepicker-day",
              item.isOutsideMonth ? "outside-month" : "",
              item.isToday ? "is-today" : "",
              item.isSelected ? "is-selected" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {item.day}
          </button>
        ))}
      </div>

      <div className="datepicker-footer">
        <button
          type="button"
          onClick={handleClear}
          className="datepicker-footer-btn"
        >
          Limpar
        </button>
        <button
          type="button"
          onClick={handleToday}
          className="datepicker-footer-btn"
        >
          Hoje
        </button>
      </div>
    </div>
  ) : null;

  return (
    <div
      ref={wrapperRef}
      className={`datepicker-wrapper ${isOpen ? "is-open" : ""}`}
    >
      {required && (
        <input
          type="text"
          tabIndex={-1}
          aria-hidden="true"
          name={name}
          value={value}
          required
          onChange={() => {}}
          className="datepicker-hidden-validator"
        />
      )}

      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`input-card datepicker-trigger ${isOpen ? "is-open" : ""}`}
      >
        <span className="datepicker-trigger-left">
          <Calendar size={17} className="datepicker-icon" />
          <span
            className={
              formattedValue ? "datepicker-value" : "datepicker-placeholder"
            }
          >
            {formattedValue || placeholder}
          </span>
        </span>
        <ChevronDown
          size={17}
          className={`datepicker-icon ${isOpen ? "rotate" : ""}`}
        />
      </button>

      {mounted && popoverContent ? createPortal(popoverContent, document.body) : null}
    </div>
  );
}
</file>

<file path="src/components/ui/date/DateInput.tsx">
'use client';

import React, { useRef } from 'react';
import { Calendar } from 'lucide-react';

interface DateInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string;
  name: string;
}

export default function DateInput({
  id,
  name,
  className = '',
  disabled = false,
  onClick,
  ...rest
}: DateInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleOpenCalendar = () => {
    const input = inputRef.current;
    if (!input || disabled) return;

    input.focus();

    if (typeof input.showPicker === 'function') {
      try {
        input.showPicker();
      } catch {
        // Fallback silencioso caso o navegador bloqueie o showPicker
      }
    }
  };

  return (
    <div
      className={`date-input-wrapper ${disabled ? 'is-disabled' : ''}`}
      onClick={handleOpenCalendar}
    >
      <input
        ref={inputRef}
        id={id}
        name={name}
        type="date"
        disabled={disabled}
        className={`input-card date-input-field ${className}`.trim()}
        onClick={(e) => {
          e.stopPropagation();
          onClick?.(e);
          handleOpenCalendar();
        }}
        {...rest}
      />
      <Calendar aria-hidden="true" className="date-input-icon" size={16} strokeWidth={2}/>
    </div>
  );
}
</file>

<file path="src/components/ui/error/ErrorScreen.tsx">
'use client';

import Link from 'next/link';

interface ErrorScreenProps {
  code?: string;
  badge?: string;
  title?: string;
  description?: string;
  digest?: string;
  reset?: () => void;
  /** Use true se renderizar dentro do grupo (sistema) para não somar duas alturas de tela */
  embedded?: boolean;
}

export function ErrorScreen({
  code = 'ERRO',
  badge = 'Falha no Sistema',
  title = 'Algo deu errado',
  description = 'Não foi possível concluir esta ação ou acessar a página solicitada no SkaL4ble.',
  digest,
  embedded = false,
}: ErrorScreenProps) {
  const isNotFound = code === '404';

  const badgeColor = isNotFound ? 'var(--roxo-escuro1)' : 'var(--vermelho)';
  const badgeBg = isNotFound
    ? 'rgba(57, 12, 136, 0.12)'
    : 'rgba(242, 56, 31, 0.12)';
  const badgeBorder = isNotFound
    ? 'rgba(57, 12, 136, 0.3)'
    : 'rgba(242, 56, 31, 0.35)';

  return (
    <section
      className={`${
        embedded ? 'flex-1 min-h-[80vh]' : 'min-h-screen w-full'
      } flex items-center justify-center p-6`}
    >
      <div
        className="panel-enter relative overflow-hidden flex flex-col items-center text-center max-w-lg w-full p-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 253, 244, 0.80) 50%, rgba(188, 177, 248, 0.80) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: 'var(--borda)',
          boxShadow: 'var(--sombra)',
          color: 'var(--preto)',
        }}
      >
        {/* Marca d'água da logo adaptada para o fundo claro */}
        <img
          src="/svg/LogoPreta.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-8 -right-8 w-56 opacity-[0.08]"
        />

        <span
          className="text-xs font-bold uppercase tracking-[0.25em] px-3 py-1 rounded-full mb-4"
          style={{
            fontFamily: 'var(--font-sansation), system-ui, sans-serif',
            backgroundColor: badgeBg,
            color: badgeColor,
            border: `1px solid ${badgeBorder}`,
          }}
        >
          {badge}
        </span>

        <h1
          className="text-6xl md:text-7xl font-bold tracking-tight mb-2 not-italic"
          style={{
            fontFamily: 'var(--font-chakra-petch), system-ui, sans-serif',
            color: isNotFound ? 'var(--roxo-escuro1)' : 'var(--vermelho)',
          }}
        >
          {code}
        </h1>

        <h2
          className="text-xl md:text-2xl font-bold mb-3 not-italic"
          style={{ color: 'var(--preto)' }}
        >
          {title}
        </h2>

        <p
          className="text-sm md:text-base mb-6 max-w-md leading-relaxed opacity-85"
          style={{
            fontFamily: 'var(--font-sansation), system-ui, sans-serif',
            color: 'var(--preto)',
          }}
        >
          {description}
        </p>

        {digest && (
          <code
            className="text-xs px-3 py-1.5 rounded-lg bg-black/10 border border-black/15 mb-6"
            style={{ color: 'var(--preto)' }}
          >
            Código técnico: {digest}
          </code>
        )}

        <div className="w-full flex items-center justify-center z-10 mt-2">
          <Link
            href="/Login"
            className="big-button flex items-center justify-center font-bold text-center no-underline"
            style={{
              color: 'var(--branco)',
              width: '68%',
              minWidth: '13rem',
              padding: '0.6rem 1.5rem',
            }}
          >
            Voltar para o Login
          </Link>
        </div>
      </div>
    </section>
  );
}
</file>

<file path="src/components/ui/filter/FilterMenu.tsx">
"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import CustomSelect, { SelectOption } from "@/src/components/ui/select/CustomSelect";

export interface FilterField {
  key: string;
  label: string;
  placeholder?: string;
  options: SelectOption[];
  includeNoneOption?: boolean;
  noneLabel?: string;
}

interface FilterMenuProps {
  id?: string;
  title?: string;
  ariaLabel?: string;
  fields: FilterField[];
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  onClear: () => void;
}

export default function FilterMenu({
  id = "menu-filtros",
  title = "Filtrar por",
  ariaLabel = "Filtros",
  fields,
  values,
  onChange,
  onClear,
}: FilterMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const filtersRef = useRef<HTMLDivElement>(null);

  const activeFiltersCount = Object.values(values).filter(Boolean).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div ref={filtersRef} className="filter-wrapper">
      <button
        type="button"
        className="filter-toggle-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls={id}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="7" y1="12" x2="17" y2="12" />
          <line x1="10" y1="18" x2="14" y2="18" />
        </svg>

        <span>Filtros</span>

        {activeFiltersCount > 0 && (
          <span className="filter-badge">{activeFiltersCount}</span>
        )}

        <ChevronDown
          size={18}
          strokeWidth={2.4}
          className={`filter-chevron ${isOpen ? "open" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          id={id}
          className="filters-dropdown"
          role="region"
          aria-label={ariaLabel}
        >
          <div className="filters-dropdown-header">
            <span>{title}</span>
            {activeFiltersCount > 0 && (
              <button
                type="button"
                className="filters-clear-btn"
                onClick={onClear}
              >
                Limpar
              </button>
            )}
          </div>

          {fields.map((field) => {
            const shouldIncludeNone = field.includeNoneOption !== false;
            const fieldOptions: SelectOption[] = shouldIncludeNone
              ? [
                  { value: "nenhum", label: field.noneLabel ?? "Nenhum" },
                  ...field.options,
                ]
              : field.options;

            return (
              <div key={field.key} className="form-group">
                <label
                  htmlFor={`${id}-${field.key}`}
                  className="form-field-label"
                >
                  {field.label}
                </label>
                <CustomSelect
                  id={`${id}-${field.key}`}
                  name={field.key}
                  value={values[field.key] ?? ""}
                  onChange={(val) =>
                    onChange(field.key, val === "nenhum" ? "" : val)
                  }
                  placeholder={field.placeholder ?? "Todos"}
                  dropdownTitle={field.label}
                  options={fieldOptions}
                />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
</file>

<file path="src/components/ui/overview/overview.module.css">
.overviewContainer {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: clamp(0.7rem, 1.5vh, 1.1rem);
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  box-sizing: border-box;
  overflow: hidden;
}

.title {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: clamp(1.35rem, 2.5vh, 1.8rem);
  font-weight: bold;
  color: var(--preto, #110e00);
  text-align: center;
  font-style: normal;
  margin: 0;
  flex-shrink: 0;
}

.statsGrid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: repeat(2, minmax(0, 1fr));
  gap: clamp(0.75rem, 1.6vh, 1.15rem);
  flex: 1;
  min-width: 0;
  min-height: 0;
  align-items: stretch;
}

.statCard {
  background-color: var(--branco, #fffdf4);
  border-radius: var(--borda, 20px);
  box-shadow: var(--sombra);
  padding: clamp(0.65rem, 1.4vh, 1rem) 0.85rem;
  width: 100%;
  height: 100%;
  max-height: 17.5rem;
  min-width: 0;
  min-height: 0;
  align-self: center;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: clamp(0.3rem, 1vh, 0.65rem);
  transition: transform 0.15s ease;
}

.statCard:hover {
  transform: translateY(-2px);
}

.cardHeader {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-weight: 700;
  font-size: clamp(1.05rem, 2vh, 1.35rem);
  color: var(--preto, #110e00);
}

.cardIcon {
  width: clamp(1.5rem, 2.7vh, 2.2rem);
  height: auto;
  color: var(--roxo-escuro1, #390c88);
  flex-shrink: 0;
}

.metricValue {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: clamp(1.6rem, 3.2vh, 2.15rem);
  font-weight: 700;
  color: var(--roxo-escuro1, #390c88);
  text-decoration: underline;
  text-underline-offset: 4px;
  text-decoration-thickness: 2.5px;
  line-height: 1.1;
}

.metricSubtitle {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: clamp(0.85rem, 1.6vh, 1.05rem);
  font-weight: 700;
  color: var(--preto, #110e00);
  line-height: 1.25;
}
</file>

<file path="src/components/ui/overview/overview.tsx">
import React from 'react';
import styles from './overview.module.css';

interface OverviewPanelProps {
  totalEmployees: number;
  assignedTickets: number;
  toolsCount: number;
  productivityAvg: number;
}

export function OverviewPanel({
  totalEmployees,
  assignedTickets,
  toolsCount,
  productivityAvg,
}: OverviewPanelProps) {
  return (
    <aside className={`container-25op ${styles.overviewContainer}`}>
      <h2 className={styles.title}>Visão Geral dos Funcionários</h2>

      <div className={styles.statsGrid}>
        {/* Card 1: Funcionários */}
        <div className={styles.statCard}>
          <div className={styles.cardHeader}>
            <img src="/icon/overview/IFuncionarios.svg" alt="" className='button-icon' />
            <span>Funcionários</span>
          </div>
          <span className={styles.metricValue}>{totalEmployees}</span>
          <span className={styles.metricSubtitle}>Desenvolvedores Cadastrados</span>
        </div>

        {/* Card 2: Tickets Atribuídos */}
        <div className={styles.statCard}>
          <div className={styles.cardHeader}>
            <img src="/icon/overview/ITicket.svg" alt="" className='button-icon' />
            <span>Tickets</span>
          </div>
          <span className={styles.metricValue}>{assignedTickets}</span>
          <span className={styles.metricSubtitle}>Em Todos os Projetos</span>
        </div>

        {/* Card 3: Ferramentas */}
        <div className={styles.statCard}>
          <div className={styles.cardHeader}>
            <img src="/icon/overview/ICode.svg" alt="" className='button-icon' />
            <span>Ferramentas</span>
          </div>
          <span className={styles.metricValue}>{toolsCount}</span>
          <span className={styles.metricSubtitle}>Tecnologias Identificadas</span>
        </div>

        {/* Card 4: Produtividade */}
        <div className={styles.statCard}>
          <div className={styles.cardHeader}>
            <img src="/icon/overview/IProd.svg" alt="" className='button-icon' />
            <span>Produtividade</span>
          </div>
          <span className={styles.metricValue}>{productivityAvg}%</span>
          <span className={styles.metricSubtitle}>Média Geral</span>
        </div>
      </div>
    </aside>
  );
}
</file>

<file path="src/components/ui/select/CustomSelect.tsx">
"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  name: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  dropdownTitle?: string;
  required?: boolean;
}

export default function CustomSelect({
  id,
  name,
  options,
  value,
  defaultValue = "",
  onChange,
  placeholder = "Selecione",
  dropdownTitle,
  required = false,
}: CustomSelectProps) {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isOpen, setIsOpen] = useState(false);
  const [openUpward, setOpenUpward] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const selectedValue = isControlled ? value : internalValue;
  const selectedOption = options.find((opt) => opt.value === selectedValue);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleToggle = () => {
    if (!isOpen && wrapperRef.current) {
      const triggerRect = wrapperRef.current.getBoundingClientRect();
      const mainEl = wrapperRef.current.closest("main");
      const containerBottom = mainEl
        ? mainEl.getBoundingClientRect().bottom
        : window.innerHeight;
      const containerTop = mainEl
        ? mainEl.getBoundingClientRect().top
        : 0;

      const spaceBelow = containerBottom - triggerRect.bottom;
      const spaceAbove = triggerRect.top - containerTop;

      // Abre para cima se não houver espaço suficiente abaixo (~260px)
      setOpenUpward(spaceBelow < 260 && spaceAbove > spaceBelow);
    }

    setIsOpen((prev) => !prev);
  };

  const handleSelect = (optionValue: string) => {
    if (!isControlled) {
      setInternalValue(optionValue);
    }
    onChange?.(optionValue);
    setIsOpen(false);
  };

  return (
    <div
      className={`custom-select-wrapper ${isOpen ? "is-open" : ""}`}
      ref={wrapperRef}
    >
      {/* Input oculto para manter o envio via FormData e a validação nativa required */}
      <input
        type="text"
        name={name}
        value={selectedValue}
        onChange={() => {}}
        required={required}
        tabIndex={-1}
        aria-hidden="true"
        className="custom-select-hidden-validator"
      />

      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        onClick={handleToggle}
        className={`input-card custom-select-trigger ${
          isOpen ? "is-open" : ""
        }`}
      >
        <span
          className={
            selectedOption
              ? "custom-select-value"
              : "custom-select-placeholder"
          }
        >
          {selectedOption ? selectedOption.label : placeholder}
        </span>

        <ChevronDown
          size={17}
          strokeWidth={2.4}
          className={`custom-select-chevron ${isOpen ? "rotate" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          className={`custom-select-dropdown ${
            openUpward ? "open-upward" : ""
          }`}
          role="listbox"
        >
          {dropdownTitle && (
            <div className="custom-select-header">
              <span>{dropdownTitle}</span>
            </div>
          )}

          <div className="custom-select-options">
            {options.map((option) => {
              const isSelected = option.value === selectedValue;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(option.value)}
                  className={`custom-select-option ${
                    isSelected ? "selected" : ""
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && (
                    <span className="custom-select-check">
                      <Check size={12} strokeWidth={3} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
</file>

<file path="src/components/ui/sidebar/sidebar.module.css">
/* sidebar.module.css */
.sidebar {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 5rem;
  flex-shrink: 0;
  height: calc(100vh - 4rem);
  background: linear-gradient(
    180deg,
    rgba(255, 253, 244, 0.80) 50%,
    rgba(188, 177, 248, 0.70) 100%
  );
  padding: 1rem 0.75rem;
  box-sizing: border-box;
  position: relative;
  z-index: 20;
  overflow: hidden;
  box-shadow: var(--sombra);
  transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
}

.sidebarExpanded {
  width: 16.25rem;
}

.topBar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.header {
  margin-bottom: 2rem;
  display: flex;
  align-items: flex-end;
}

.logo {
  font-size: 3rem;
  font-weight: bold;
  font-style: normal;
  line-height: 1;
  color: var(--preto);
  margin: 0;
  padding-bottom: 0.65rem;
  display: inline-block;
  white-space: nowrap;
  border-bottom: 2px solid var(--preto);
}

.logoShort {
  display: inline;
}

.logoFull {
  display: none;
}

.sidebarExpanded .logoShort {
  display: none;
}

.sidebarExpanded .logoFull {
  display: inline;
}

.mobileToggle {
  display: none;
}

.nav {
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 0.25rem;
  z-index: 2;
}

.navGroup {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.navItem {
  display: flex;
  align-items: center;
  width: 100%;
  box-sizing: border-box;
  padding: 0.4rem 0.95rem;
  text-decoration: none;
  color: var(--preto);
  font-size: 1.4rem;
  font-weight: 700;
  border-radius: 8px;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.navTrigger {
  cursor: pointer;
  user-select: none;
}

.navItem:hover,
.active {
  color: var(--roxo-escuro1);
  background-color: var(--roxo-claro3);
}

.icon {
  width: 1.6rem;
  height: auto;
  flex-shrink: 0;
}

.navLabel {
  opacity: 0;
  max-width: 0;
  margin-left: 0;
  overflow: hidden;
  transition: opacity 0.18s ease, max-width 0.25s cubic-bezier(0.22, 1, 0.36, 1), margin-left 0.25s ease;
}

.sidebarExpanded .navLabel {
  opacity: 1;
  max-width: 14rem;
  margin-left: 0.55rem;
}

.chevron {
  width: 1.1rem;
  height: 1.1rem;
  margin-left: auto;
  flex-shrink: 0;
  transition: transform 0.2s ease;
}

.chevronOpen {
  transform: rotate(180deg);
}

/* Mini-menu alinhado ao centro do ícone pai */
.subMenu {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  margin-top: 0.25rem;
  margin-left: 1.5rem;
  padding-left: 1.15rem;
  border-left: 2px solid var(--roxo-claro2);
}

.subNavItem {
  display: block;
  padding: 0.25rem 0.55rem;
  text-decoration: none;
  color: var(--preto);
  font-size: 1.05rem;
  font-weight: 600;
  border-radius: 6px;
  white-space: nowrap;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.subNavItem:hover,
.subActive {
  color: var(--roxo-escuro1);
  background-color: var(--roxo-claro3);
}

.subActive {
  font-weight: 700;
}

/* Oculta o mini-menu e a seta quando a sidebar está recolhida */
.sidebar:not(.sidebarExpanded):not(.sidebarOpen) .subMenu,
.sidebar:not(.sidebarExpanded):not(.sidebarOpen) .chevron {
  display: none;
}

.watermarkContainer {
  position: absolute;
  bottom: 2%;
  transform: translateX(-2%);
  width: min(30rem, 215%, 45vh);
  opacity: 0;
  pointer-events: none;
  z-index: 1;
  transition: opacity 0.25s ease, width 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}

.sidebarExpanded .watermarkContainer {
  opacity: 0.05;
}

.watermarkSvg {
  width: 100%;
  height: auto;
  display: block;
}

/* Tablet */
@media (max-width: 1024px) {
  .sidebar {
    width: 4.6rem;
    padding: 1rem 0.65rem;
  }

  .sidebarExpanded {
    width: 14.5rem;
  }

  .logo {
    font-size: 2.4rem;
  }

  .navItem {
    font-size: 1.2rem;
  }

  .icon {
    width: 1.4rem;
  }

  .subMenu {
    margin-left: 1.6rem;
    padding-left: 1rem;
  }

  .subNavItem {
    font-size: 1rem;
  }
}

/* Mobile: vira barra superior retrátil */
@media (max-width: 768px) {
  .sidebar,
  .sidebarExpanded {
    width: 100%;
    height: auto;
    align-items: stretch;
    padding: 0.75rem 1.25rem;
  }

  .topBar {
    justify-content: space-between;
  }

  .header {
    margin-bottom: 0;
  }

  .logo {
    font-size: 2rem;
    padding-bottom: 0.25rem;
  }

  .logoShort,
  .sidebarExpanded .logoShort {
    display: none;
  }

  .logoFull,
  .sidebarExpanded .logoFull {
    display: inline;
  }

  .mobileToggle {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    padding: 0.55rem 0.75rem;
  }

  .mobileToggle span {
    display: block;
    width: 1.35rem;
    height: 2px;
    background-color: var(--branco);
    border-radius: 2px;
  }

  .nav {
    display: none;
    flex-direction: column;
    gap: 0.25rem;
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px solid rgba(17, 14, 0, 0.15);
  }

  .navOpen {
    display: flex;
  }

  .navItem {
    padding: 0.35rem 0.4rem;
  }

  .navLabel {
    opacity: 1;
    max-width: none;
    margin-left: 0.55rem;
  }

  .subMenu {
    margin-left: 1.05rem;
    padding-left: 0.9rem;
  }

  .watermarkContainer {
    display: none;
    opacity: 0;
  }

  .sidebarOpen .watermarkContainer {
    display: block;
    opacity: 0.05;
    width: 13rem;
    right: -1.5rem;
    bottom: -1.5rem;
    transform: none;
  }
}
</file>

<file path="src/components/ui/sidebar/sidebar.tsx">
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./sidebar.module.css";

interface SubNavItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  iconSrc: string;
  subItems?: SubNavItem[];
}

const navItems: NavItem[] = [
  {
    label: "Funcionários",
    iconSrc: "/icon/IFuncionarios.svg",
    subItems: [
      { label: "Lista de Funcionários", href: "/ListaFuncionarios" },
      { label: "Novo Funcionário", href: "/NovoFuncionario" },
    ],
  },
  {
    label: "Projetos",
    iconSrc: "/icon/IProjetos.svg",
    subItems: [
      { label: "Lista de Projetos", href: "/ListaProjetos" },
      { label: "Novo Projeto", href: "/NovoProjeto" },
    ],
  },
  { label: "To-Do List", href: "/to-do", iconSrc: "/icon/IToDoList.svg" },
  { label: "Treinamento", href: "/treinamento", iconSrc: "/icon/ITreino.svg" },
  { label: "Configurações", href: "/configuracoes", iconSrc: "/icon/IConfiguracoes.svg" },
];

export const Sidebar = () => {
  const pathname = usePathname();
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  return (
    <aside
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`${styles.sidebar} ${isHovered ? styles.sidebarExpanded : ""} ${
        isMobileOpen ? styles.sidebarOpen : ""
      }`}
    >
      {/* Título / Logo + Botão Mobile */}
      <div className={styles.topBar}>
        <div className={styles.header}>
          <h1 className={styles.logo}>
            <span className={styles.logoShort}>L4</span>
            <span className={styles.logoFull}>SkaL4ble</span>
          </h1>
        </div>

        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setIsMobileOpen((prev) => !prev)}
          aria-expanded={isMobileOpen}
          aria-label="Abrir ou fechar menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Navegação */}
      <nav className={`${styles.nav} ${isMobileOpen ? styles.navOpen : ""}`}>
        {navItems.map((item) => {
          const hasSubItems = Boolean(item.subItems?.length);
          const isChildActive = item.subItems?.some((sub) => pathname === sub.href);
          const isActive = item.href ? pathname === item.href : Boolean(isChildActive);
          const isMenuOpen = openMenus[item.label] ?? Boolean(isChildActive);

          if (hasSubItems) {
            return (
              <div key={item.label} className={styles.navGroup}>
                <div
                  role="button"
                  tabIndex={0}
                  title={item.label}
                  aria-expanded={isMenuOpen}
                  onClick={() => toggleMenu(item.label)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleMenu(item.label);
                    }
                  }}
                  className={`${styles.navItem} ${styles.navTrigger} ${
                    isActive ? styles.active : ""
                  }`}
                >
                  <img src={item.iconSrc} alt="" className={styles.icon} />
                  <span className={styles.navLabel}>{item.label}</span>
                  <svg
                    className={`${styles.chevron} ${isMenuOpen ? styles.chevronOpen : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>

                {isMenuOpen && (
                  <div className={styles.subMenu}>
                    {item.subItems!.map((sub) => {
                      const isSubActive = pathname === sub.href;

                      return (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setIsMobileOpen(false)}
                          className={`${styles.subNavItem} ${
                            isSubActive ? styles.subActive : ""
                          }`}
                        >
                          {sub.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href!}
              title={item.label}
              aria-label={item.label}
              onClick={() => setIsMobileOpen(false)}
              className={`${styles.navItem} ${isActive ? styles.active : ""}`}
            >
              <img src={item.iconSrc} alt="" className={styles.icon} />
              <span className={styles.navLabel}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Marca d'água geométrica no fundo */}
      <div className={styles.watermarkContainer}>
        <img className={styles.watermarkSvg} src="/svg/LogoPreta.svg" alt="Logo Watermark" />
      </div>
    </aside>
  );
};

export default Sidebar;
</file>

<file path="src/components/ui/ticket/ticket.module.css">
.ticket {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
  padding: 0.95rem 1.1rem;
  background-color: rgba(255, 253, 244, 0.78);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border-radius: var(--borda-menor);
  border: 1px solid rgba(57, 12, 136, 0.15);
  border-left: 7px solid var(--roxo-escuro1);
  box-shadow: 0 3px 8px rgba(17, 14, 0, 0.12);
  cursor: grab;
  transition: transform 0.15s ease-in-out, background-color 0.2s ease-in-out;
}

.ticket:hover {
  transform: translateY(-2px);
  background-color: var(--branco);
}

.ticket:active {
  cursor: grabbing;
}

/* Cores na borda esquerda conforme a coluna */
.bordaPendente {
  border-left-color: var(--amarelo2);
}

.bordaAndamento {
  border-left-color: var(--roxo-escuro2);
}

.bordaConcluido {
  border-left-color: var(--verde);
  opacity: 0.88;
}

.bordaTransferencia {
  border-left-color: var(--vermelho);
}

/* Cabeçalho */
.cabecalho {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
}

.grupoEsquerda {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.codigo {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--roxo-escuro1);
}

.categoria {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.12rem 0.55rem;
  background-color: var(--roxo-claro3);
  color: var(--roxo-escuro1);
  border-radius: 6px;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
}

/* Badges de Prioridade */
.badgePrioridade {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.15rem 0.65rem;
  border-radius: 999px;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.8rem;
  font-weight: 700;
}

.prioridadeAlta {
  background-color: rgba(242, 56, 31, 0.16);
  color: var(--vermelho);
}

.prioridadeMedia {
  background-color: var(--amarelo2);
  color: var(--preto);
}

.prioridadeBaixa {
  background-color: rgba(28, 218, 136, 0.18);
  color: #0b7a4b;
}

/* Título e Descrição */
.titulo {
  margin: 0;
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--preto);
  line-height: 1.25;
}

.descricao {
  margin: 0;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.92rem;
  color: var(--preto);
  opacity: 0.8;
  line-height: 1.35;
}

/* Prazo: pílula com cor conforme a urgência */
.linhaPrazo {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.4rem;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.85rem;
  font-weight: 700;
}

.dataExata {
  font-weight: 400;
  opacity: 0.8;
}

.prazoAtrasado {
  background-color: rgba(242, 56, 31, 0.16);
  color: var(--vermelho);
}

.prazoUrgente {
  background-color: var(--amarelo2);
  color: var(--preto);
}

.prazoProximo {
  background-color: var(--roxo-claro3);
  color: var(--roxo-escuro1);
}

.prazoNormal {
  background-color: transparent;
  color: var(--roxo-escuro2);
  padding-left: 0;
}

.prazoConcluido {
  background-color: transparent;
  color: var(--preto);
  opacity: 0.7;
  padding-left: 0;
}

/* Rodapé: Foto do Funcionário + Voltar */
.rodape {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.6rem;
  margin-top: 0.25rem;
  padding-top: 0.6rem;
  border-top: 1px solid rgba(57, 12, 136, 0.12);
}

.infoFuncionario {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  min-width: 0;
}

.avatarContainer {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid var(--roxo-escuro1);
  background-color: var(--roxo-claro3);
  color: var(--roxo-escuro1);
  overflow: hidden;
  flex-shrink: 0;
}

.fotoAvatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatarIniciais {
  font-family: var(--font-chakra-petch), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  line-height: 1;
}

.nomeFuncionario {
  font-family: var(--font-sansation), system-ui, sans-serif;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--preto);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Botão de voltar */
.acoes {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  flex-shrink: 0;
}

.ticket .botaoSecundario {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.35rem 0.6rem;
  background-color: var(--roxo-claro3);
  color: var(--roxo-escuro1);
  border-radius: var(--borda-menor);
  cursor: pointer;
}

.ticket .botaoSecundario:hover {
  background-color: var(--roxo-claro2);
}
</file>

<file path="src/components/ui/ticket/ticket.tsx">
'use client';

import React, { useState } from 'react';
import { ArrowLeft, Calendar, Flag, Tag, User } from 'lucide-react';
import estilos from './ticket.module.css';

export type StatusTicket = 'Pendentes' | 'Em Andamento' | 'Concluídos' | 'Transferência';
export type PrioridadeTicket = 'Alta' | 'Média' | 'Baixa';

export interface TicketProps {
  id: string;
  titulo: string;
  descricao?: string;
  status: StatusTicket;
  prioridade?: PrioridadeTicket;
  categoria?: string;
  prazo?: string;
  responsavel?: string;
  fotoResponsavel?: string;
  aoIniciarArrasto?: (e: React.DragEvent<HTMLElement>) => void;
  aoVoltar?: () => void;
  aoMudarPrioridade?: () => void;
}

/* ===================== */
/*   Helpers: iniciais   */
/* ===================== */

// "Mariana Silva" -> "MS"
const obterIniciais = (nome: string) => {
  const partes = nome.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return '?';
  const primeira = partes[0][0];
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : '';
  return (primeira + ultima).toUpperCase();
};

/* ================== */
/*   Helpers: prazo   */
/* ================== */

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

type TomPrazo = 'atrasado' | 'urgente' | 'proximo' | 'normal' | 'concluido';

const CLASSE_TOM_PRAZO: Record<TomPrazo, string> = {
  atrasado: estilos.prazoAtrasado,
  urgente: estilos.prazoUrgente,
  proximo: estilos.prazoProximo,
  normal: estilos.prazoNormal,
  concluido: estilos.prazoConcluido,
};

// Lê só AAAA-MM-DD para evitar o deslocamento de fuso (UTC x horário local)
const lerDataLocal = (valor: string) => {
  const [ano, mes, dia] = valor.slice(0, 10).split('-').map(Number);
  if (!ano || !mes || !dia) return null;
  return new Date(ano, mes - 1, dia);
};

// "15 dez" (com o ano só se for diferente do atual)
const formatarDataCurta = (data: Date) => {
  const base = `${data.getDate()} ${MESES[data.getMonth()]}`;
  return data.getFullYear() === new Date().getFullYear() ? base : `${base} ${data.getFullYear()}`;
};

interface InfoPrazo {
  texto: string;
  data: string;
  mostrarData: boolean;
  completo: string;
  tom: TomPrazo;
}

const descreverPrazo = (prazo: string, concluido: boolean): InfoPrazo | null => {
  const data = lerDataLocal(prazo);
  if (!data) return null;

  const agora = new Date();
  const inicioHoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
  const dias = Math.round((data.getTime() - inicioHoje.getTime()) / 86_400_000);

  const dataCurta = formatarDataCurta(data);
  const completo = data.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const base = { data: dataCurta, completo };

  if (concluido) {
    return { ...base, texto: `Prazo: ${dataCurta}`, mostrarData: false, tom: 'concluido' };
  }
  if (dias < 0) {
    const atraso = Math.abs(dias);
    return {
      ...base,
      texto: `Atrasado há ${atraso} dia${atraso > 1 ? 's' : ''}`,
      mostrarData: true,
      tom: 'atrasado',
    };
  }
  if (dias === 0) return { ...base, texto: 'Vence hoje', mostrarData: false, tom: 'urgente' };
  if (dias === 1) return { ...base, texto: 'Vence amanhã', mostrarData: false, tom: 'urgente' };
  if (dias <= 3) return { ...base, texto: `Vence em ${dias} dias`, mostrarData: true, tom: 'proximo' };
  if (dias <= 7) return { ...base, texto: `Vence em ${dias} dias`, mostrarData: true, tom: 'normal' };

  return { ...base, texto: `Entrega ${dataCurta}`, mostrarData: false, tom: 'normal' };
};

/* =============== */
/*   Componente    */
/* =============== */

export default function Ticket({
  id,
  titulo,
  descricao,
  status,
  prioridade = 'Média',
  categoria,
  prazo,
  responsavel,
  fotoResponsavel,
  aoIniciarArrasto,
  aoVoltar,
  aoMudarPrioridade,
}: TicketProps) {
  // Se a imagem não carregar (URL quebrada), cai para as iniciais
  const [fotoQuebrada, setFotoQuebrada] = useState(false);
  const mostrarFoto = Boolean(fotoResponsavel) && !fotoQuebrada;

  const classeBordaStatus =
    status === 'Pendentes'
      ? estilos.bordaPendente
      : status === 'Em Andamento'
      ? estilos.bordaAndamento
      : status === 'Concluídos'
      ? estilos.bordaConcluido
      : estilos.bordaTransferencia;

  const classePrioridade =
    prioridade === 'Alta'
      ? estilos.prioridadeAlta
      : prioridade === 'Média'
      ? estilos.prioridadeMedia
      : estilos.prioridadeBaixa;

  const infoPrazo = prazo ? descreverPrazo(prazo, status === 'Concluídos') : null;

  return (
    <article
      className={`${estilos.ticket} ${classeBordaStatus}`}
      draggable={Boolean(aoIniciarArrasto)}
      onDragStart={aoIniciarArrasto}
    >
      <div className={estilos.cabecalho}>
        <div className={estilos.grupoEsquerda}>
          <span className={estilos.codigo}>#{id}</span>
          {categoria && (
            <span className={estilos.categoria}>
              <Tag size={14} />
              {categoria}
            </span>
          )}
        </div>

        <span
          className={`${estilos.badgePrioridade} ${classePrioridade}`}
          onClick={aoMudarPrioridade}
          style={{ cursor: aoMudarPrioridade ? 'pointer' : 'default' }}
          title="Clique para alterar a prioridade"
        >
          <Flag size={14} />
          {prioridade}
        </span>
      </div>

      <h4 className={estilos.titulo}>{titulo}</h4>
      {descricao && <p className={estilos.descricao}>{descricao}</p>}

      {infoPrazo && (
        <div
          className={`${estilos.linhaPrazo} ${CLASSE_TOM_PRAZO[infoPrazo.tom]}`}
          title={infoPrazo.completo}
        >
          <Calendar size={14} />
          <span>{infoPrazo.texto}</span>
          {infoPrazo.mostrarData && <span className={estilos.dataExata}>· {infoPrazo.data}</span>}
        </div>
      )}

      <div className={estilos.rodape}>
        <div className={estilos.infoFuncionario}>
          <div className={estilos.avatarContainer}>
            {mostrarFoto ? (
              <img
                src={fotoResponsavel}
                alt={responsavel || 'Funcionário'}
                className={estilos.fotoAvatar}
                onError={() => setFotoQuebrada(true)}
              />
            ) : responsavel ? (
              <span className={estilos.avatarIniciais}>{obterIniciais(responsavel)}</span>
            ) : (
              <User size={22} />
            )}
          </div>
          <span className={estilos.nomeFuncionario}>
            {responsavel || 'Não atribuído'}
          </span>
        </div>

        {/* Voltar etapa: iniciar, concluir e transferir agora são feitos por drag and drop */}
        {status !== 'Pendentes' && aoVoltar && (
          <div className={estilos.acoes}>
            <button
              type="button"
              className={estilos.botaoSecundario}
              onClick={aoVoltar}
              title="Voltar etapa"
            >
              <ArrowLeft size={22} />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
</file>

<file path="src/context/AuthContext.tsx">
"use client";

import { jwtDecode } from "jwt-decode";
import { AuthContextData, Login, UsuarioAuth, UsuarioPayload } from "../@types/autenticacao";
import { autenticacaoService, NEXT_PUBLIC_TOKEN_KEY} from "../services/api/autenticacaoService";
import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";
import secureLocalStorage from "react-secure-storage";
import { useRouter } from "next/navigation";


const AuthContext = createContext<AuthContextData | null>(null)

const CLAIM = "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/";
const CLAIM_ROLE = "http://schemas.microsoft.com/ws/2008/06/identity/claims/role";

export function decodificarToken(token: string): UsuarioAuth | null{
    try{
        const decoded = jwtDecode<UsuarioPayload>(token)

         if (decoded.exp && decoded.exp * 1000 < Date.now()) return null;

        return{
            nome: decoded[`${CLAIM}name` as keyof UsuarioPayload] as string || "",
            email: decoded[`${CLAIM}emailaddress` as keyof UsuarioPayload] as string || "",
            usuarioId: decoded[`${CLAIM}nameidentifier` as keyof UsuarioPayload] as string || "",
            role: decoded[CLAIM_ROLE],
        }
    } catch{
        return null;
    }
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const router = useRouter();
    const [usuario, setUsuario] = useState<UsuarioAuth | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const tokenSalvo = secureLocalStorage.getItem(NEXT_PUBLIC_TOKEN_KEY);

        if (typeof tokenSalvo === "string") {
            const usuarioDecodificado = decodificarToken(tokenSalvo);

            if (usuarioDecodificado) {
                setToken(tokenSalvo);
                setUsuario(usuarioDecodificado);
            } else {
                secureLocalStorage.removeItem(NEXT_PUBLIC_TOKEN_KEY); // inválido ou expirado
            }
        }

        setLoading(false);
    }, []);

    async function login(dados: Login) {
        const novoToken = await autenticacaoService.Login(dados); // já salva o token

        const usuarioDecodificado = decodificarToken(novoToken);
        if (!usuarioDecodificado) throw new Error("Token inválido");

        setToken(novoToken);
        setUsuario(usuarioDecodificado);
    }

    const loginGitHub = useCallback(async (code: string) => {
        const novoToken = await autenticacaoService.LoginGitHub(code);
        const usuarioDecodificado = decodificarToken(novoToken);

        if (!usuarioDecodificado) throw new Error("Token inválido");

        setToken(novoToken);
        setUsuario(usuarioDecodificado);
    }, []);

    async function logout() {
        secureLocalStorage.removeItem(NEXT_PUBLIC_TOKEN_KEY);
        setToken(null);
        setUsuario(null);
        router.replace("/Login"); // ajuste para a sua rota de login
    }

    return (
        <AuthContext.Provider value={{ usuario, token, loading, login, loginGitHub, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuth deve ser usado dentro de um AuthProvider");
    return context;
}
</file>

<file path="src/hooks/projeto.ts">

</file>

<file path="src/hooks/redefinir-senha.ts">
'use client';

import { useState } from 'react';
import type { redefinicao, solicitacao } from '@/src/@types/redefinicao-senha';
import { autenticacaoService } from '@/src/services/api/redefinirSenhaService';

const MENSAGEM_PADRAO_SOLICITACAO =
  'Se o e-mail estiver cadastrado, enviaremos as instruções.';
const MENSAGEM_PADRAO_REDEFINICAO = 'Sua senha foi redefinida com sucesso.';

export function useSolicitacaoRedefinicao() {
  const [enviando, setEnviando] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);

  const limparMensagens = () => {
    setMensagemSucesso(null);
    setMensagemErro(null);
  };

  const solicitar = async (dados: solicitacao): Promise<boolean> => {
    setEnviando(true);
    limparMensagens();

    try {
      const mensagem = await autenticacaoService.solicitarRedefinicao(dados);
      setMensagemSucesso(mensagem || MENSAGEM_PADRAO_SOLICITACAO);
      return true;
    } catch (error: unknown) {
      setMensagemErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível solicitar a redefinição de senha.',
      );
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const redefinir = async (
    email: string,
    dados: redefinicao,
  ): Promise<boolean> => {
    setEnviando(true);
    limparMensagens();

    try {
      const mensagem = await autenticacaoService.redefinirSenha(email, dados);
      setMensagemSucesso(mensagem || MENSAGEM_PADRAO_REDEFINICAO);
      return true;
    } catch (error: unknown) {
      setMensagemErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível redefinir a senha.',
      );
      return false;
    } finally {
      setEnviando(false);
    }
  };

  return {
    enviando,
    mensagemSucesso,
    mensagemErro,
    limparMensagens,
    solicitar,
    redefinir,
  };
}
</file>

<file path="src/hooks/useConfigurarSonarQube.ts">
"use client";

import { useMemo, useState, useCallback, useEffect } from "react";
import { api } from "@/src/services/api/api";
import { projetoService } from "@/src/services/api/projetoService";

export type SonarWorkflowTipo = "Maven" | "JS/TS & Web" | ".NET";
export type SonarRunnerOS = "Linux" | "Windows" | "macOS";

export interface SecretGithubItem {
  nome: string;
  descricao?: string;
  valor?: string | null;
}

export interface ConfiguracaoSonarApi {
  projetoSonarId: string;
  chaveSonar: string;
  tokenSonar: string;
  urlSonarQube: string;
  branch?: string;
  caminhoArquivo?: string;
  conteudoYaml?: string;
  secretsGithub?: SecretGithubItem[];
}

export interface WorkflowSonarApi {
  workflowId: number;
  nome: string;
}

export interface ResultadoConfiguracaoSonar {
  workflowTipo: SonarWorkflowTipo;
  os?: SonarRunnerOS;
  tokenGerado: boolean;
  pulado?: boolean;
}

interface UseConfigurarSonarQubeParams {
  projetoSonarId?: string;
  projetoId?: number | string;
  projectKey?: string;
  sonarHostUrl?: string;
  workflowInicial?: SonarWorkflowTipo;
  onVoltar?: () => void;
  onConcluir?: (dados: ResultadoConfiguracaoSonar) => void;
  onPular?: () => void;
}

const RUNNER_BY_OS: Record<SonarRunnerOS, string> = {
  Linux: "ubuntu-latest",
  Windows: "windows-latest",
  macOS: "macos-latest",
};

const WORKFLOW_PERMITIDOS: SonarWorkflowTipo[] = [
  "Maven",
  "JS/TS & Web",
  ".NET",
];

function normalizarComparacao(valor?: string | null): string {
  return (valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function normalizarWorkflow(nome?: string): SonarWorkflowTipo | null {
  if (!nome) return null;
  const limpo = nome.trim().toLowerCase();
  if (limpo.includes("maven")) return "Maven";
  if (limpo.includes("js") || limpo.includes("ts") || limpo.includes("web")) {
    return "JS/TS & Web";
  }
  if (
    limpo.includes("net") ||
    limpo.includes("dotnet") ||
    limpo.includes(".net")
  ) {
    return ".NET";
  }
  return null;
}

function extrairSonarInfoDeObjeto(obj: any): {
  sonarId?: string;
  chaveSonar?: string;
  urlSonar?: string;
} {
  if (!obj || typeof obj !== "object") return {};

  const sonarId =
    obj?.projetoSonarId ??
    obj?.ProjetoSonarId ??
    obj?.sonar?.projetoSonarId ??
    obj?.sonar?.ProjetoSonarId ??
    obj?.projetoSonar?.projetoSonarId ??
    obj?.projetoSonar?.ProjetoSonarId;

  const chaveSonar =
    obj?.chaveSonar ??
    obj?.ChaveSonar ??
    obj?.projectKey ??
    obj?.sonar?.chaveSonar ??
    obj?.sonar?.ChaveSonar ??
    obj?.projetoSonar?.chaveSonar;

  const urlSonar =
    obj?.urlSonarQube ??
    obj?.UrlSonarQube ??
    obj?.sonar?.urlSonarQube ??
    obj?.sonar?.UrlSonarQube;

  return {
    sonarId: sonarId ? String(sonarId) : undefined,
    chaveSonar: chaveSonar ? String(chaveSonar) : undefined,
    urlSonar: urlSonar ? String(urlSonar) : undefined,
  };
}

export function useConfigurarSonarQube({
  projetoSonarId: projetoSonarIdInicial,
  projetoId,
  projectKey: projectKeyInicial = "SkaL4ble",
  sonarHostUrl: sonarHostInicial = "http://localhost:9000",
  workflowInicial = "Maven",
  onVoltar,
  onConcluir,
  onPular,
}: UseConfigurarSonarQubeParams = {}) {
  const [resolvedSonarId, setResolvedSonarId] = useState<string | undefined>(
    projetoSonarIdInicial
  );
  const [projectKey, setProjectKey] = useState(projectKeyInicial);
  const [sonarHostUrl, setSonarHostUrl] = useState(sonarHostInicial);
  const [workflowTipo, setWorkflowTipo] =
    useState<SonarWorkflowTipo>(workflowInicial);
  const [osSelecionado, setOsSelecionado] = useState<SonarRunnerOS>("Linux");

  const [workflowsDisponiveis, setWorkflowsDisponiveis] = useState<
    WorkflowSonarApi[]
  >([]);
  const [caminhoArquivoYaml, setCaminhoArquivoYaml] = useState(
    ".github/workflows/build.yml"
  );
  const [yamlDaApi, setYamlDaApi] = useState<string | null>(null);
  const [secretsDaApi, setSecretsDaApi] = useState<SecretGithubItem[]>([]);

  const [tokenGerado, setTokenGerado] = useState<string | null>(null);
  const [gerandoToken, setGerandoToken] = useState(false);
  const [carregandoConfig, setCarregandoConfig] = useState(false);
  const [erroToken, setErroToken] = useState<string | null>(null);
  const [tokenConfirmado, setTokenConfirmado] = useState(false);

  const [copiadoKey, setCopiadoKey] = useState<string | null>(null);

  useEffect(() => {
    if (projetoSonarIdInicial) {
      setResolvedSonarId(projetoSonarIdInicial);
    }
  }, [projetoSonarIdInicial]);

  // Tenta resolver projetoSonarId (e dados vinculados) a partir do projetoId ou da listagem de projetos
  const resolverProjetoSonarId = useCallback(async (): Promise<
    string | undefined
  > => {
    if (resolvedSonarId) {
      return resolvedSonarId;
    }

    // 1. Se tivermos projetoId, tenta buscar diretamente em Projeto/{id}
    if (projetoId) {
      try {
        const { data } = await api.get(
          `Projeto/${encodeURIComponent(String(projetoId))}`
        );
        const info = extrairSonarInfoDeObjeto(data?.data ?? data);
        if (info.chaveSonar) setProjectKey(info.chaveSonar);
        if (info.urlSonar) setSonarHostUrl(info.urlSonar);
        if (info.sonarId) {
          setResolvedSonarId(info.sonarId);
          return info.sonarId;
        }
      } catch {
        // Segue para fallback na listagem de projetos
      }
    }

    // 2. Fallback pela listagem de projetos (mesmo padrão usado na consulta de projetos)
    try {
      const listaProjetos = await projetoService.ListarProjetos();
      if (Array.isArray(listaProjetos) && listaProjetos.length > 0) {
        const alvoId = projetoId ? String(projetoId) : "";
        const alvoChave = normalizarComparacao(projectKey);

        const encontrado = [...listaProjetos].reverse().find((p: any) => {
          const pId = String(p?.projetoId ?? p?.ProjetoId ?? p?.id ?? "");
          if (alvoId && pId === alvoId) return true;

          const pNome = normalizarComparacao(p?.nome ?? p?.Nome);
          const pChave = normalizarComparacao(
            p?.chaveSonar ?? p?.ChaveSonar ?? p?.projectKey
          );
          return Boolean(
            alvoChave && (pChave === alvoChave || pNome === alvoChave)
          );
        });

        if (encontrado) {
          const info = extrairSonarInfoDeObjeto(encontrado);
          if (info.chaveSonar) setProjectKey(info.chaveSonar);
          if (info.urlSonar) setSonarHostUrl(info.urlSonar);
          if (info.sonarId) {
            setResolvedSonarId(info.sonarId);
            return info.sonarId;
          }
        }
      }
    } catch {
      // Não lança aqui; o chamador decide a mensagem de diagnóstico
    }

    return undefined;
  }, [resolvedSonarId, projetoId, projectKey]);

  // Carrega workflows permitidos e configuração inicial do projeto SonarQube quando houver ID
  useEffect(() => {
    let ativo = true;

    async function carregarDadosIniciais() {
      setCarregandoConfig(true);
      try {
        const resWorkflows = await api.get("SonarQube/workflows");
        const listaWf = Array.isArray(resWorkflows.data)
          ? (resWorkflows.data as WorkflowSonarApi[])
          : [];

        if (ativo && listaWf.length > 0) {
          const filtrados = listaWf.filter(
            (w) => normalizarWorkflow(w.nome) !== null
          );
          setWorkflowsDisponiveis(filtrados.length > 0 ? filtrados : listaWf);
        }

        const sonarIdAtual = ativo ? await resolverProjetoSonarId() : undefined;

        if (ativo && sonarIdAtual) {
          const resConfig = await api.get(
            `SonarQube/projetos/${encodeURIComponent(sonarIdAtual)}/configuracao`
          );
          const cfg = resConfig.data as ConfiguracaoSonarApi;

          if (ativo && cfg) {
            if (cfg.chaveSonar) setProjectKey(cfg.chaveSonar);
            if (cfg.urlSonarQube) setSonarHostUrl(cfg.urlSonarQube);
            if (cfg.caminhoArquivo) setCaminhoArquivoYaml(cfg.caminhoArquivo);
            if (cfg.conteudoYaml) setYamlDaApi(cfg.conteudoYaml);
            if (Array.isArray(cfg.secretsGithub)) {
              setSecretsDaApi(cfg.secretsGithub);
            }
          }
        }
      } catch {
        // Fallback silencioso para manter os defaults locais caso ainda não carregue
      } finally {
        if (ativo) setCarregandoConfig(false);
      }
    }

    carregarDadosIniciais();

    return () => {
      ativo = false;
    };
  }, [resolverProjetoSonarId]);

  const sonarPropertiesContent = useMemo(
    () => `sonar.projectKey=${projectKey}`,
    [projectKey]
  );

  const yamlContent = useMemo(() => {
    const runnerJs = RUNNER_BY_OS[osSelecionado];

    if (workflowTipo === "Maven") {
      return `name: Build

on:
  push:
    branches:
      - develop

jobs:
  build:
    name: Build and analyze
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@34e114876b0b11c390a56381ad16ebd13914f8d5 # v4.3.1
        with:
          fetch-depth: 0 # Shallow clones should be disabled for a better relevancy of analysis
      - name: Set up JDK 21
        uses: actions/setup-java@c1e323688fd81a25caa38c78aa6df2d33d3e20d9 # v4.8.0
        with:
          java-version: 21
          distribution: 'zulu' # Alternative distribution options are available.
      - name: Cache SonarQube packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: ~/.sonar/cache
          key: \${{ runner.os }}-sonar
          restore-keys: \${{ runner.os }}-sonar
      - name: Cache Maven packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: ~/.m2
          key: \${{ runner.os }}-m2-\${{ hashFiles('**/pom.xml') }}
          restore-keys: \${{ runner.os }}-m2
      - name: Build and analyze
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}
        run: mvn -B verify org.sonarsource.scanner.maven:sonar-maven-plugin:sonar -Dsonar.projectKey=${projectKey}`;
    }

    if (workflowTipo === "JS/TS & Web") {
      return `name: Build

on:
  push:
    branches:
      - develop

jobs:
  build:
    name: Build and analyze
    runs-on: ${runnerJs}

    steps:
      - uses: actions/checkout@34e114876b0b11c390a56381ad16ebd13914f8d5 # v4.3.1
        with:
          fetch-depth: 0 # Shallow clones should be disabled for a better relevancy of analysis
      - name: Cache SonarQube packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: ~/.sonar/cache
          key: \${{ runner.os }}-sonar
          restore-keys: \${{ runner.os }}-sonar
      - name: SonarQube Scan
        uses: sonarsource/sonarqube-scan-action@v5
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}`;
    }

    if (workflowTipo === ".NET" && yamlDaApi) {
      return yamlDaApi;
    }

    return `name: Build

on:
  push:
    branches:
      - develop

jobs:
  build:
    name: Build and analyze
    runs-on: windows-latest

    steps:
      - uses: actions/checkout@34e114876b0b11c390a56381ad16ebd13914f8d5 # v4.3.1
        with:
          fetch-depth: 0 # Shallow clones should be disabled for a better relevancy of analysis
      - name: Set up JDK 21
        uses: actions/setup-java@c1e323688fd81a25caa38c78aa6df2d33d3e20d9 # v4.8.0
        with:
          java-version: 21
          distribution: 'zulu' # Alternative distribution options are available.
      - name: Cache SonarQube packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: \${{ runner.temp }}\\cache
          key: \${{ runner.os }}-sonar
          restore-keys: \${{ runner.os }}-sonar
      - name: Setup .NET Core SDK
        uses: actions/setup-dotnet@v4
      - name: Install SonarScanner for .NET
        run: dotnet tool install --global dotnet-sonarscanner
      - name: Build and analyze
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}
        run: |
          dotnet-sonarscanner begin /k:"${projectKey}" /d:sonar.host.url="\${{ secrets.SONAR_HOST_URL }}" /d:sonar.token="\${{ secrets.SONAR_TOKEN }}"
          dotnet build --no-incremental
          dotnet-sonarscanner end /d:sonar.token="\${{ secrets.SONAR_TOKEN }}"`;
  }, [workflowTipo, osSelecionado, projectKey, yamlDaApi]);

  const copiarTexto = useCallback(async (texto: string, chaveFeedback: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiadoKey(chaveFeedback);
      setTimeout(() => {
        setCopiadoKey((atual) => (atual === chaveFeedback ? null : atual));
      }, 2000);
    } catch {
      setErroToken("Não foi possível copiar para a área de transferência.");
    }
  }, []);

  // Resolve o projetoSonarId antes de chamar GET api/SonarQube/projetos/{id}/token
  const handleGerarToken = useCallback(async () => {
    setErroToken(null);
    setGerandoToken(true);
    setTokenConfirmado(false);

    try {
      const sonarIdFinal = await resolverProjetoSonarId();

      if (!sonarIdFinal) {
        setErroToken(
          "Não foi possível localizar o projetoSonarId vinculado ao projeto no SkaL4ble. Verifique se o projetoSonarId é retornado pelo backend ou clique em 'Pular por agora'."
        );
        return;
      }

      const { data } = await api.get(
        `SonarQube/projetos/${encodeURIComponent(sonarIdFinal)}/token`
      );

      const tokenRecebido =
        data?.token ??
        data?.Token ??
        (typeof data === "string" ? data : null);

      if (!tokenRecebido) {
        throw new Error("A API não retornou o token do projeto.");
      }

      setTokenGerado(String(tokenRecebido));
    } catch (error: unknown) {
      const apiErr = error as {
        response?: { data?: { message?: string; Message?: string } | string };
        message?: string;
      };

      const msgApi =
        typeof apiErr?.response?.data === "string"
          ? apiErr.response.data
          : apiErr?.response?.data?.message || apiErr?.response?.data?.Message;

      setErroToken(
        msgApi || apiErr?.message || "Erro ao obter token do SonarQube."
      );
    } finally {
      setGerandoToken(false);
    }
  }, [resolverProjetoSonarId]);

  const handleConfirmarToken = useCallback(() => {
    setTokenConfirmado(true);
    setTokenGerado(null);
  }, []);

  const handleDescartarTokenVisual = useCallback(() => {
    setTokenGerado(null);
    setTokenConfirmado(false);
  }, []);

  const handleVoltarClick = useCallback(() => {
    onVoltar?.();
  }, [onVoltar]);

  const handlePularClick = useCallback(() => {
    if (onPular) {
      onPular();
      return;
    }
    onConcluir?.({
      workflowTipo,
      os: workflowTipo === "JS/TS & Web" ? osSelecionado : undefined,
      tokenGerado: Boolean(tokenGerado || tokenConfirmado),
      pulado: true,
    });
  }, [
    onPular,
    onConcluir,
    workflowTipo,
    osSelecionado,
    tokenGerado,
    tokenConfirmado,
  ]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onConcluir?.({
        workflowTipo,
        os: workflowTipo === "JS/TS & Web" ? osSelecionado : undefined,
        tokenGerado: Boolean(tokenGerado || tokenConfirmado),
        pulado: false,
      });
    },
    [onConcluir, workflowTipo, osSelecionado, tokenGerado, tokenConfirmado]
  );

  return {
    projetoSonarId: resolvedSonarId,
    projectKey,
    sonarHostUrl,
    caminhoArquivoYaml,
    secretsDaApi,
    workflowsDisponiveis,
    workflowOptions: WORKFLOW_PERMITIDOS,
    workflowTipo,
    setWorkflowTipo,
    osSelecionado,
    setOsSelecionado,
    tokenGerado,
    setTokenGerado,
    gerandoToken,
    carregandoConfig,
    erroToken,
    tokenConfirmado,
    setTokenConfirmado,
    copiadoKey,
    sonarPropertiesContent,
    yamlContent,
    copiarTexto,
    handleGerarToken,
    handleConfirmarToken,
    handleDescartarTokenVisual,
    handleVoltarClick,
    handlePularClick,
    handleSubmit,
  };
}
</file>

<file path="src/hooks/useDetalhesFuncionario.ts">

</file>

<file path="src/hooks/useNovoProjetoPrimeiraEtapa.ts">
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { StatusProjeto, TipoProjeto } from "@/src/@types/projeto";
import { StatusProjetoService } from "@/src/services/api/statusProjetoService";
import { TipoProjetoService } from "@/src/services/api/tipoProjetoService";
import { Tecnologia } from "../@types/tecnologia";
import { tecnologiaService } from "../services/api/tecnologiaService";
import {
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
} from "@/src/@types/novo-projeto-draft";

export function usePrimeiraEtapa() {
  const router = useRouter();
  const multiselectRef = useRef<HTMLDivElement>(null);

  // Lista de tecnologias disponíveis
  const [isTechOpen, setIsTechOpen] = useState(false);
  const [techSearch, setTechSearch] = useState<string>("");
  const [listaTecnologias, setListaTecnologias] = useState<Tecnologia[]>([]);

  // Estados das listagens da API
  const [listaStatus, setListaStatus] = useState<StatusProjeto[]>([]);
  const [listaTipos, setListaTipos] = useState<TipoProjeto[]>([]);
  const [carregandoDados, setCarregandoDados] = useState(true);

  // Estados dos inputs do formulário
  const [nome, setNome] = useState<string>("");
  const [tipo, setTipo] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [linkRepositorio, setLinkRepositorio] = useState<string>("");
  const [prazo, setPrazo] = useState("");
  const [selectedTechs, setSelectedTechs] = useState<number[]>([]);

  async function carregarInformacoes() {
    try {
      setCarregandoDados(true);
      const [responseStatus, responseTipos, responseTecnologias] =
        await Promise.all([
          StatusProjetoService.ListarStatusProjeto(),
          TipoProjetoService.ListarTiposProjeto(),
          tecnologiaService.ListarTecnologias(),
        ]);

      setListaStatus(responseStatus);
      setListaTipos(responseTipos);
      setListaTecnologias(responseTecnologias);
    } catch (error) {
      console.error("Erro ao carregar informações do projeto:", error);
    } finally {
      setCarregandoDados(false);
    }
  }

  // 1. Carrega listas da API e restaura o rascunho da Etapa 1 (caso exista)
  useEffect(() => {
    carregarInformacoes();

    const draft = carregarDraftNovoProjeto();
    if (draft.etapa1) {
      setNome(draft.etapa1.nome ?? "");
      setTipo(draft.etapa1.tipo ? String(draft.etapa1.tipo) : "");
      setStatus(draft.etapa1.status ? String(draft.etapa1.status) : "");
      setPrazo(draft.etapa1.prazo ?? "");
      setLinkRepositorio(draft.etapa1.linkRepositorio ?? "");
      setSelectedTechs(draft.etapa1.tecnologias ?? []);
    }

    const handleClickOutside = (event: MouseEvent) => {
      if (
        multiselectRef.current &&
        !multiselectRef.current.contains(event.target as Node)
      ) {
        setIsTechOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsTechOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const opcoesTipos = listaTipos.map((item) => ({
    value: String(item.tipoProjetoId),
    label: item.nomeTipoProjeto,
  }));

  const opcoesStatus = listaStatus.map((item) => ({
    value: String(item.statusProjetoId),
    label: item.nomeStatusProjeto,
  }));

  const toggleTech = (techId: number) => {
    setSelectedTechs((prev) =>
      prev.includes(techId)
        ? prev.filter((id) => id !== techId)
        : [...prev, techId]
    );
  };

  const removeTech = (techId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedTechs((prev) => prev.filter((id) => id !== techId));
  };

  const limparTechs = () => setSelectedTechs([]);

  const filteredTechs = listaTecnologias.filter((tech) =>
    tech.nomeTecnologia.toLowerCase().includes(techSearch.toLowerCase())
  );

  const selectedTechObjects = listaTecnologias.filter((tech) =>
    selectedTechs.includes(tech.tecnologiaId)
  );

  // 2. Salva a Etapa 1 no sessionStorage mantendo o que já existe nas etapas 2 e 3
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const draftAtual = carregarDraftNovoProjeto();

    salvarDraftNovoProjeto({
      ...draftAtual,
      etapaAtual: 2,
      etapa1: {
        nome,
        tipo: Number(tipo),
        status: Number(status),
        tecnologias: selectedTechs,
        prazo,
        linkRepositorio,
      },
    });

    router.push("/NovoProjeto/SegundaEtapa");
  };

  const handleVoltar = () => {
    router.back();
  };

  return {
    nome,
    setNome,
    tipo,
    setTipo,
    status,
    setStatus,
    linkRepositorio,
    setLinkRepositorio,
    prazo,
    setPrazo,
    selectedTechs,
    selectedTechObjects,
    opcoesTipos,
    opcoesStatus,
    carregandoDados,
    multiselectRef,
    isTechOpen,
    setIsTechOpen,
    techSearch,
    setTechSearch,
    filteredTechs,
    toggleTech,
    removeTech,
    limparTechs,
    handleSubmit,
    handleVoltar,
  };
}
</file>

<file path="src/hooks/useNovoProjetoSegundaEtapa.ts">
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  LinkDocumentacao,
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
} from "@/src/@types/novo-projeto-draft";

interface UseNovoProjetoSegundaEtapaProps {
  onVoltar?: () => void;
  onAvancar?: () => void;
}

function normalizarUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();

  if (!trimmed) return "";

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

export function useNovoProjetoSegundaEtapa({
  onVoltar,
  onAvancar,
}: UseNovoProjetoSegundaEtapaProps = {}) {
  const router = useRouter();

  const [descricao, setDescricao] = useState<string>("");
  const [documentacoes, setDocumentacoes] = useState<LinkDocumentacao[]>([]);
  const [urlDoc, setUrlDoc] = useState("");
  const [erroDoc, setErroDoc] = useState("");

  // Carregar rascunho
  useEffect(() => {
    const draft = carregarDraftNovoProjeto();

    setDescricao(draft.etapa2.descricao ?? "");
    setDocumentacoes(draft.etapa2.documentacoes ?? []);

    salvarDraftNovoProjeto({
      ...draft,
      etapaAtual: 2,
    });
  }, []);

  // Salvar Etapa 2
  const persistirEtapa2 = (
    novaDescricao: string,
    novasDocumentacoes: LinkDocumentacao[]
  ) => {
    const draft = carregarDraftNovoProjeto();

    salvarDraftNovoProjeto({
      ...draft,
      etapaAtual: 2,
      etapa2: {
        descricao: novaDescricao,
        documentacoes: novasDocumentacoes,
      },
    });
  };

  // Alterar descrição
  const handleDescricaoChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const valor = e.target.value;
    setDescricao(valor);
    persistirEtapa2(valor, documentacoes);
  };

  // Adicionar documentação
  const handleAdicionarLink = () => {
    setErroDoc("");

    const urlNormalizada = normalizarUrl(urlDoc);

    if (!urlNormalizada) {
      setErroDoc("Informe o link da documentação.");
      return;
    }

    try {
      const urlValidada = new URL(urlNormalizada);

      if (
        urlValidada.protocol !== "http:" &&
        urlValidada.protocol !== "https:"
      ) {
        throw new Error("Protocolo inválido");
      }
    } catch {
      setErroDoc("Insira uma URL válida.");
      return;
    }

    const novoItem: LinkDocumentacao = {
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      url: urlNormalizada,
    };

    const atualizada = [...documentacoes, novoItem];

    setDocumentacoes(atualizada);
    persistirEtapa2(descricao, atualizada);
    setUrlDoc("");
  };

  // Remover documentação
  const handleRemoverLink = (id: string) => {
    const atualizada = documentacoes.filter((item) => item.id !== id);
    setDocumentacoes(atualizada);
    persistirEtapa2(descricao, atualizada);
  };

  // Voltar
  const handleVoltarClick = () => {
    persistirEtapa2(descricao, documentacoes);

    if (onVoltar) {
      onVoltar();
      return;
    }

    router.push("/NovoProjeto");
  };

  // Avançar
  const handleAvancarClick = () => {
    if (!descricao.trim()) {
      return;
    }

    persistirEtapa2(descricao, documentacoes);

    if (onAvancar) {
      onAvancar();
      return;
    }

    router.push("/NovoProjeto/TerceiraEtapa");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleAvancarClick();
  };

  return {
    // Estados
    descricao,
    documentacoes,
    urlDoc,
    setUrlDoc,
    erroDoc,

    // Ações
    handleDescricaoChange,
    handleAdicionarLink,
    handleRemoverLink,
    handleVoltarClick,
    handleSubmit,
  };
}
</file>

<file path="src/hooks/useNovoProjetoTerceiraEtapa.ts">
import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Usuario } from "@/src/@types/usuario";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";
import { UsuarioService } from "@/src/services/api/usuarioService";
import { cargoService } from "@/src/services/api/cargoService";
import { atuacaoService } from "@/src/services/api/atuacaoService";
import {
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
} from "@/src/@types/novo-projeto-draft";
import { projetoService } from "@/src/services/api/projetoService";

export const normalizeText = (text?: string | null) =>
  (text ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const normalizeBoolean = (value: unknown): boolean => {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;

  const normalized = normalizeText(String(value ?? ""));
  return ["true", "1", "sim", "yes"].includes(normalized);
};

function obterCargo(cargo: unknown): { id: string; nome: string } {
  if (typeof cargo === "string") {
    return { id: "", nome: cargo || "Não definido" };
  }

  if (cargo && typeof cargo === "object") {
    const obj = cargo as { cargoId?: number | string; id?: number | string; nomeCargo?: string };
    return {
      id: String(obj.cargoId ?? obj.id ?? ""),
      nome: String(obj.nomeCargo || "Não definido"),
    };
  }

  return { id: "", nome: "Não definido" };
}

function obterAtuacao(atuacao: unknown): { id: string; nome: string } {
  if (typeof atuacao === "string") {
    return { id: "", nome: atuacao || "Não definido" };
  }

  if (atuacao && typeof atuacao === "object") {
    const obj = atuacao as { atuacaoId?: number | string; id?: number | string; nomeAtuacao?: string };
    return {
      id: String(obj.atuacaoId ?? obj.id ?? ""),
      nome: String(obj.nomeAtuacao || "Não definido"),
    };
  }

  return { id: "", nome: "Não definido" };
}

function obterImagem(imagem: unknown): string {
  if (!imagem || typeof imagem !== "string") {
    return "/avatars/kayo.png";
  }

  const valor = imagem.trim();
  if (!valor) return "/avatars/kayo.png";

  if (valor.startsWith("data:image/")) return valor;

  if (
    valor.startsWith("http://") ||
    valor.startsWith("https://") ||
    valor.startsWith("/")
  ) {
    return valor;
  }

  if (valor.startsWith("iVBORw0KGgo")) return `data:image/png;base64,${valor}`;
  if (valor.startsWith("/9j/")) return `data:image/jpeg;base64,${valor}`;
  if (valor.startsWith("R0lGOD")) return `data:image/gif;base64,${valor}`;
  if (valor.startsWith("UklGR")) return `data:image/webp;base64,${valor}`;

  return "/avatars/kayo.png";
}

const INITIAL_FILTERS = {
  affinity: "", // guarda atuacaoId
  role: "",     // guarda cargoId
  canTeach: "",
};

export type FilterKey = keyof typeof INITIAL_FILTERS;

export function useNovoProjetoTerceiraEtapa() {
  const router = useRouter();
  const filtersRef = useRef<HTMLDivElement>(null);

  // Funcionários e opções de filtro
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

  // Estados de carregamento
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingFilters, setIsLoadingFilters] = useState(true);

  // Pesquisa e filtros
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Seleção de funcionários (armazena os usuarioId)
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);

  // Submissão e erros
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Carrega os IDs dos funcionários salvos no rascunho
  useEffect(() => {
    const draft = carregarDraftNovoProjeto();

    const etapa3Draft = draft.etapa3 as {
      selectedMemberIds?: string[];
    };

    const savedIds = Array.isArray(etapa3Draft?.selectedMemberIds)
      ? etapa3Draft.selectedMemberIds.map(String)
      : [];

    setSelectedMemberIds(savedIds);

    salvarDraftNovoProjeto({
      ...draft,
      etapaAtual: 3,
      etapa3: {
        ...draft.etapa3,
        selectedMemberIds: savedIds,
      },
    });
  }, []);

  const persistirEtapa3 = (nextMemberIds: string[]) => {
    const draft = carregarDraftNovoProjeto();

    salvarDraftNovoProjeto({
      ...draft,
      etapaAtual: 3,
      etapa3: {
        ...draft.etapa3,
        selectedMemberIds: nextMemberIds,
      },
    });
  };

  // Busca lista de funcionários
  useEffect(() => {
    async function fetchMembers() {
      try {
        setIsLoading(true);
        setLoadError(null);

        const response = await UsuarioService.ListarUsuarios({
          nome: "",
          nomeGithub: "",
          cargo: "",
        });

        const usuariosResponse: any = response;
        const listaUsuarios = Array.isArray(usuariosResponse)
          ? usuariosResponse
          : Array.isArray(usuariosResponse?.data)
            ? usuariosResponse.data
            : [];

        const formattedMembers = listaUsuarios.map((item: any) => {
          const cargoInfo = obterCargo(item.cargo);
          const atuacaoInfo = obterAtuacao(item.atuacao);
          const nomeUsuario = item.nomeUsuario ?? item.nome ?? "Sem nome";
          const aptoEnsinar = normalizeBoolean(
            item.aptoEnsinar ?? item.aptoAEnsinar
          );
          const imagem = obterImagem(item.fotoPerfil ?? item.imagem);

          // Garante a captura exata do ID do usuário vindo da API
          const idReal = String(item.usuarioId ?? item.id ?? item.UsuarioId ?? "");

          return {
            ...item,
            usuarioId: idReal,
            id: idReal,
            nomeUsuario,
            name: nomeUsuario,
            cargo: cargoInfo.nome,
            cargoId: String(item.cargoId ?? cargoInfo.id ?? ""),
            atuacao: atuacaoInfo.nome,
            atuacaoId: String(item.atuacaoId ?? atuacaoInfo.id ?? ""),
            github: item.nomeGithub ?? "",
            nomeGithub: item.nomeGithub ?? "",
            imagem,
            fotoPerfil: imagem,
            avatarUrl: imagem,
            canTeach: aptoEnsinar,
            train: aptoEnsinar ? "Sim" : "Não",
          };
        });

        setUsuarios(formattedMembers);
      } catch (error) {
        console.error("Erro ao carregar funcionários:", error);
        setLoadError(
          "Não foi possível carregar os funcionários. Tente atualizar a página."
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchMembers();
  }, []);

  // Busca cargos e atuações para os filtros
  useEffect(() => {
    async function fetchFilters() {
      try {
        setIsLoadingFilters(true);

        const [listaCargos, listaAtuacoes] = await Promise.all([
          cargoService.ListarCargo(),
          atuacaoService.ListarAtuacao(),
        ]);

        setCargos(listaCargos);
        setAtuacoes(listaAtuacoes);
      } catch (error) {
        console.error("Erro ao carregar cargos e atuações:", error);
      } finally {
        setIsLoadingFilters(false);
      }
    }

    fetchFilters();
  }, []);

  // Fecha menu de filtros ao clicar fora ou apertar ESC
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        filtersRef.current &&
        !filtersRef.current.contains(event.target as Node)
      ) {
        setIsFiltersOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsFiltersOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  const handleFilterChange = (key: FilterKey, value: string) => {
    const normalizedValue = value === "nenhum" ? "" : value;
    setFilters((prev) => ({
      ...prev,
      [key]: normalizedValue,
    }));
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  // Seleciona/remove o ID do usuário
  const handleToggleMember = (memberId: string) => {
    const idNormalizado = String(memberId);
    if (!idNormalizado) return;

    setSelectedMemberIds((prev) => {
      const updated = prev.includes(idNormalizado)
        ? prev.filter((id) => id !== idNormalizado)
        : [...prev, idNormalizado];

      persistirEtapa3(updated);
      return updated;
    });
  };

  // Filtragem por busca textual e pelos IDs dos selects
  const filteredMembers = useMemo(() => {
    const normalizedSearch = normalizeText(searchQuery);

    return usuarios.filter((usuario) => {
      if (normalizedSearch) {
        const matchesName = normalizeText(usuario.nomeUsuario).includes(
          normalizedSearch
        );
        const matchesGithub = normalizeText(usuario.nomeGithub).includes(
          normalizedSearch
        );
        const matchesCargo = normalizeText(usuario.cargo).includes(
          normalizedSearch
        );
        const matchesAtuacao = normalizeText(usuario.atuacao).includes(
          normalizedSearch
        );

        if (
          !matchesName &&
          !matchesGithub &&
          !matchesCargo &&
          !matchesAtuacao
        ) {
          return false;
        }
      }

      // Filtro por atuacaoId
      if (filters.affinity) {
        if (usuario.atuacaoId !== filters.affinity) {
          return false;
        }
      }

      // Filtro por cargoId
      if (filters.role) {
        if (usuario.cargoId !== filters.role) {
          return false;
        }
      }

      // Filtro por aptidão para ensinar
      if (filters.canTeach) {
        const isMentor = Boolean(usuario.canTeach);
        if (filters.canTeach === "sim" && !isMentor) return false;
        if (filters.canTeach === "nao" && isMentor) return false;
      }

      return true;
    });
  }, [searchQuery, filters, usuarios]);

  const membersForList = useMemo(
    () =>
      filteredMembers.map((member) => ({
        ...member,
        train: member.train ?? (member.canTeach ? "Sim" : "Não"),
      })),
    [filteredMembers]
  );

  const handleVoltarParaEtapa2 = () => {
    persistirEtapa3(selectedMemberIds);
    router.push("/NovoProjeto/SegundaEtapa");
  };

  const handleCadastrar = async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      persistirEtapa3(selectedMemberIds);
      const draftAtualizado = carregarDraftNovoProjeto();

      console.log("IDs dos usuários selecionados:", selectedMemberIds);
      const respostaCadastro: any =
        await projetoService.cadastrarProjeto(draftAtualizado);

      const dataObj = respostaCadastro?.data ?? respostaCadastro ?? {};
      let projetoIdCriado =
        dataObj?.projetoId ?? dataObj?.ProjetoId ?? dataObj?.id ?? dataObj?.Id;

      let projetoSonarIdCriado =
        dataObj?.projetoSonarId ??
        dataObj?.ProjetoSonarId ??
        dataObj?.sonar?.projetoSonarId ??
        dataObj?.sonar?.ProjetoSonarId ??
        dataObj?.projetoSonar?.projetoSonarId ??
        dataObj?.projetoSonar?.ProjetoSonarId;

      let chaveSonarCriada =
        dataObj?.chaveSonar ??
        dataObj?.ChaveSonar ??
        dataObj?.projectKey ??
        dataObj?.sonar?.chaveSonar ??
        dataObj?.sonar?.ChaveSonar;

      let urlSonarCriada =
        dataObj?.urlSonarQube ??
        dataObj?.UrlSonarQube ??
        dataObj?.sonar?.urlSonarQube ??
        dataObj?.sonar?.UrlSonarQube;

      // Se o POST não devolveu os IDs direto, tenta localizar o projeto criado na listagem
      if (!projetoIdCriado) {
        try {
          const listaProjetos = await projetoService.ListarProjetos();
          const nomeAlvo = normalizeText(draftAtualizado?.etapa1?.nome);
          const repoAlvo = normalizeText(
            draftAtualizado?.etapa1?.linkRepositorio
          );

          const encontrado = [...(listaProjetos ?? [])]
            .reverse()
            .find((p: any) => {
              const pNome = normalizeText(p?.nome ?? p?.Nome);
              const pRepo = normalizeText(
                p?.linkRepositorio ?? p?.LinkRepositorio
              );
              return (
                (nomeAlvo && pNome === nomeAlvo) ||
                (repoAlvo && pRepo === repoAlvo)
              );
            }) as any;

          if (encontrado) {
            projetoIdCriado =
              encontrado?.projetoId ?? encontrado?.ProjetoId ?? encontrado?.id;
            projetoSonarIdCriado =
              projetoSonarIdCriado ??
              encontrado?.projetoSonarId ??
              encontrado?.ProjetoSonarId ??
              encontrado?.sonar?.projetoSonarId;
            chaveSonarCriada =
              chaveSonarCriada ??
              encontrado?.chaveSonar ??
              encontrado?.ChaveSonar;
            urlSonarCriada =
              urlSonarCriada ??
              encontrado?.urlSonarQube ??
              encontrado?.UrlSonarQube;
          }
        } catch {
          // Segue para a tela do Sonar mesmo se a listagem falhar
        }
      }

      setProjetoCriadoSonar({
        projetoId: projetoIdCriado ? String(projetoIdCriado) : undefined,
        projetoSonarId: projetoSonarIdCriado
          ? String(projetoSonarIdCriado)
          : undefined,
        projectKey: chaveSonarCriada
          ? String(chaveSonarCriada)
          : draftAtualizado?.etapa1?.nome || undefined,
        sonarHostUrl: urlSonarCriada ? String(urlSonarCriada) : undefined,
      });

      // Abre a tela opcional de configuração do SonarQube após o POST da 3ª etapa
      setMostrarTelaSonar(true);
    } catch (error: any) {
      console.error("Erro ao cadastrar projeto:", error);
      setSubmitError(
        error.message ||
          "Não foi possível concluir o cadastro. Verifique os dados ou tente novamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFinalizarFluxoPosCadastro = () => {
    setMostrarTelaSonar(false);
    router.push("/ListaProjetos");
  };

  // Tela opcional de configuração do SonarQube após o POST da 3ª etapa
  const [mostrarTelaSonar, setMostrarTelaSonar] = useState(false);
  const [projetoCriadoSonar, setProjetoCriadoSonar] = useState<{
    projetoId?: string;
    projetoSonarId?: string;
    projectKey?: string;
    sonarHostUrl?: string;
  } | null>(null);

  return {
    usuarios,
    cargos,
    atuacoes,
    membersForList,
    isLoading,
    isLoadingFilters,
    loadError,
    filtersRef,
    isFiltersOpen,
    setIsFiltersOpen,
    searchQuery,
    setSearchQuery,
    filters,
    activeFiltersCount,
    handleFilterChange,
    handleClearFilters,
    selectedMemberIds,
    handleToggleMember,
    isSubmitting,
    submitError,
    handleVoltarParaEtapa2,
    handleCadastrar,
    mostrarTelaSonar,
    setMostrarTelaSonar,
    projetoCriadoSonar,
    handleFinalizarFluxoPosCadastro,
  };
}
</file>

<file path="src/services/api/api.ts">
import axios from "axios";
import secureLocalStorage from "react-secure-storage";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

if (!baseURL) {
  throw new Error("NEXT_PUBLIC_API_URL não foi configurada.");
}

export const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  const token = secureLocalStorage.getItem(
    process.env.NEXT_PUBLIC_TOKEN_KEY || "Token"
  );

  if (typeof token === "string" && token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
</file>

<file path="src/services/api/atuacaoService.ts">
import { atuacao } from "@/src/@types/atuacao";
import { api } from "./api";

export const atuacaoService = {
    async ListarAtuacao(): Promise<atuacao[]> {
        const response = await api.get<atuacao[]>("Atuacao");
        return response.data;
    },

    async ObterAtuacaoPorId(id: number): Promise<atuacao> {
        const response = await api.get<atuacao>(`Atuacao/${id}`);
        return response.data;
    },
};

export const AtuacaoService = atuacaoService;
</file>

<file path="src/services/api/autenticacaoService.ts">
import secureLocalStorage from "react-secure-storage";
import { Login, LoginResponse } from "@/src/@types/autenticacao";
import { api } from "./api";

export const NEXT_PUBLIC_TOKEN_KEY = "Token";

export const autenticacaoService = {
    async Login(dados: Login): Promise<string> {
        try {
            const response = await api.post<LoginResponse>("Autenticacao/login", dados);
            const token = response.data.token;
            
            secureLocalStorage.setItem(NEXT_PUBLIC_TOKEN_KEY, token);
            return token;
        } catch {
            throw new Error("Email ou senha inválidos");
        }
    },

    async LoginGitHub(code: string): Promise<string> {
        try {
            const response = await api.post<LoginResponse>("Autenticacao/github", { code });
            const token = response.data.token;
            secureLocalStorage.setItem(NEXT_PUBLIC_TOKEN_KEY, token);
            return token;
        } catch (error: any) {
            const mensagem = error?.response?.data;
            throw new Error(typeof mensagem === "string" ? mensagem : "Não foi possível entrar com o GitHub.");
        }
    }
}
</file>

<file path="src/services/api/cargoService.ts">
import { api } from "./api";
import { cargo } from "@/src/@types/cargo";

export const cargoService = {
    async ListarCargo(): Promise<cargo[]>{
        const response = await api.get<cargo[]>("Cargo");
        
        return response.data
    },

    async ObterCargoPorId(id: number): Promise<cargo | null> {
        try {
            const response = await api.get<cargo>(`Cargo/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erro ao obter o cargo:", error);
            return null;
        }
    }
}
</file>

<file path="src/services/api/gameficacaoService.ts">
import { api } from '@/src/services/api/api';
import type {
  GameficacaoFuncionario,
  UsuarioResumoTrilha,
} from '@/src/@types/gameficacao';

export async function obterGameficacaoPorFuncionario(
  usuarioId: string
): Promise<GameficacaoFuncionario> {
  const { data } = await api.get<GameficacaoFuncionario>(
    `funcionarios-gameficacao/${encodeURIComponent(usuarioId)}`
  );
  return data;
}

export async function obterUsuarioTrilha(
  usuarioId: string
): Promise<UsuarioResumoTrilha> {
  const { data } = await api.get<UsuarioResumoTrilha>(
    `Usuario/${encodeURIComponent(usuarioId)}`
  );
  return data;
}
</file>

<file path="src/services/api/metricasService.ts">
import { Metricas } from "@/src/@types/metricas";
import { api } from "./api";

export const MetricasService = {
    async ObterMetricaPorId(id: string): Promise<Metricas> {
        const response = await api.get<Metricas>(`Metrica/${id}`);
        console.log(response.data)
        return response.data;
    }
}
</file>

<file path="src/services/api/projetoService.ts">
import { CriarProjeto, Projeto } from "@/src/@types/projeto";
import { api } from "./api";
import { DraftNovoProjeto } from "@/src/@types/novo-projeto-draft";

export const projetoService = {
    async ListarProjetos(): Promise<Projeto[]> {
        const response = await api.get<Projeto[]>("Projeto");

        return response.data;
    },

    async cadastrarProjeto(dados: DraftNovoProjeto): Promise<any> {
        try {
            const formData = new FormData();

            formData.append("Nome", dados.etapa1.nome);
            formData.append("Descricao", dados.etapa2.descricao ?? "");
            formData.append("Prazo", dados.etapa1.prazo ?? "");
            formData.append("LinkRepositorio", dados.etapa1.linkRepositorio);
            formData.append("StatusId", dados.etapa1.status.toString());
            formData.append("TipoId", dados.etapa1.tipo.toString());

            dados.etapa1.tecnologias?.forEach((techId) => {
                formData.append("TecnologiasIds", String(techId));
            });

            dados.etapa3?.selectedMemberIds?.forEach((usuarioId) => {
                formData.append("UsuariosId", usuarioId);
            });

            console.table(Array.from(formData.entries()));
            const response = await api.post("Projeto", formData);
            return response.data;

        } catch (error: any) {
            console.error("ERRO DETALHADO DA API:", error.response?.data);
            throw new Error(
                error.response?.data?.message ||
                JSON.stringify(error.response?.data?.errors) ||
                "Erro ao cadastrar projeto."
            );
        }
    },
};
</file>

<file path="src/services/api/redefinirSenhaService.ts">
import axios from "axios";
import { redefinicao, solicitacao } from "@/src/@types/redefinicao-senha";
import { api } from "./api";

function mensagemErroApi(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (typeof data === "string" && data.trim()) {
      return data;
    }

    if (
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
    ) {
      return data.message;
    }
  }

  return error instanceof Error && error.message ? error.message : fallback;
}

export const autenticacaoService = {
  async solicitarRedefinicao(dados: solicitacao): Promise<string> {
    try {
      const response = await api.post<string>(
        "Autenticacao/solicitar-redefinicao",
        dados,
      );
      return response.data;
    } catch (error: unknown) {
      throw new Error(
        mensagemErroApi(error, "Não foi possível solicitar a redefinição de senha."),
      );
    }
  },

  async redefinirSenha(email: string, dados: redefinicao): Promise<string> {
    try {
      const response = await api.post<string>("Autenticacao/redefinir-senha", {
        email,
        ...dados,
      });
      return response.data;
    } catch (error: unknown) {
      throw new Error(
        mensagemErroApi(error, "Não foi possível redefinir a senha."),
      );
    }
  },
};
</file>

<file path="src/services/api/sonarQubeService.ts">
import { api } from "./api";
import { IssueSonar } from "@/src/@types/sonarqube";

export const sonarQubeFrontService = {
  // Ajuste a rota conforme o controller da sua API .NET (ex.: "SonarQube/issues/projeto/{chave}")
  async listarIssuesProjeto(chaveProjetoSonar: string): Promise<IssueSonar[]> {
    try {
      const response = await api.get<IssueSonar[]>(
        `SonarQube/projetos/${encodeURIComponent(chaveProjetoSonar)}/issues`
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data ||
          "Erro ao buscar issues do SonarQube."
      );
    }
  },

  // Ajuste a rota conforme o controller da sua API .NET
  async listarIssuesFuncionario(
    chaveProjetoSonar: string,
    emailFuncionario: string
  ): Promise<IssueSonar[]> {
    try {
      const response = await api.get<IssueSonar[]>(
        `SonarQube/projetos/${encodeURIComponent(chaveProjetoSonar)}/issues/funcionario`,
        { params: { email: emailFuncionario } }
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data ||
          "Erro ao buscar issues do funcionário no SonarQube."
      );
    }
  },
};
</file>

<file path="src/services/api/statusProjetoService.ts">
import { StatusProjeto } from "@/src/@types/projeto";
import { api } from "./api";

export const StatusProjetoService = {
    async ListarStatusProjeto(): Promise<StatusProjeto[]>{
        const response = await api.get<StatusProjeto[]>("StatusProjeto");

        return response.data
    }
}
</file>

<file path="src/services/api/tecnologiaService.ts">
import { Tecnologia } from "@/src/@types/tecnologia";
import { api } from "./api";

export const tecnologiaService = {
    async ListarTecnologias(): Promise<Tecnologia[]> {
        const response = await api.get<Tecnologia[]>("Tecnologia");
        return response.data;
    }
}
</file>

<file path="src/services/api/ticketService.ts">
import {
  CreateTicketPayload,
  TicketResponse,
  UpdateTicketPayload,
} from "@/src/@types/ticket";
import { api } from "./api";

// Monta uma mensagem de erro informativa a partir da resposta da API:
// "<mensagem padrão> (HTTP <status>) - <detalhe>"
function extrairMensagem(error: any, padrao: string): string {
  const status = error.response?.status;
  const data = error.response?.data;

  let detalhe = "";
  if (typeof data === "string") {
    detalhe = data;
  } else if (data?.message) {
    detalhe = data.message;
  } else if (data?.errors) {
    // Formato de validação do ASP.NET: { errors: { Campo: ["mensagem"] } }
    detalhe = Object.entries(data.errors)
      .map(([campo, msgs]) => `${campo}: ${(msgs as string[]).join(", ")}`)
      .join(" | ");
  } else if (data?.title) {
    detalhe = data.title;
  }

  return `${padrao}${status ? ` (HTTP ${status})` : ""}${detalhe ? ` - ${detalhe}` : ""}`;
}

export const ticketService = {
  async listarTickets(): Promise<TicketResponse[]> {
    try {
      const response = await api.get<TicketResponse[]>("Ticket");
      return response.data;
    } catch (error: any) {
      throw new Error(extrairMensagem(error, "Erro ao listar tickets."));
    }
  },

  async criarTicket(dados: CreateTicketPayload): Promise<void> {
    try {
      await api.post("Ticket", dados);
    } catch (error: any) {
      throw new Error(extrairMensagem(error, "Erro ao criar ticket."));
    }
  },

  async atualizarTicket(id: number, dados: UpdateTicketPayload): Promise<void> {
    try {
      await api.put(`Ticket/${id}`, dados);
    } catch (error: any) {
      throw new Error(extrairMensagem(error, "Erro ao atualizar ticket."));
    }
  },

  async mudarStatusTicket(id: number, statusTicketId: number): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/status/${statusTicketId}`);
    } catch (error: any) {
      throw new Error(
        extrairMensagem(error, "Erro ao atualizar status do ticket.")
      );
    }
  },
};
</file>

<file path="src/services/api/tipoProjetoService.ts">
import { api } from "./api";
import { TipoProjeto } from "@/src/@types/projeto";

export const TipoProjetoService = {
    async ListarTiposProjeto(): Promise<TipoProjeto[]>{
        const response = await api.get<TipoProjeto[]>("TipoProjeto");
        
        return response.data
    }
}
</file>

<file path="src/services/api/usuarioService.ts">
import { Usuario } from "../../@types/usuario";
import { api } from "./api";

export interface FiltroListarUsuarios {
    nome?: string;
    nomeGithub?: string;
    cargo?: string;
}

export const UsuarioService = {
    async ListarUsuarios(filtros?: FiltroListarUsuarios): Promise<Usuario[]> {
        const response = await api.get<Usuario[]>("Usuario", {
            params: filtros,
        });

        return response.data;
    },

    async ObterUsuarioPorId(id: string): Promise<Usuario> {
        const usuarios = await this.ListarUsuarios();
        const encontrado = usuarios.find(
            (u) => String((u as Usuario & { id?: string | number }).id) === String(id)
        );

        if (!encontrado) {
            throw new Error("Funcionário não encontrado.");
        }

        return encontrado;
    },
};
</file>

<file path="src/utils/auth.ts">
import secureLocalStorage from "react-secure-storage";

export function verificarAutenticacao(){
    const token = secureLocalStorage.getItem("Token");

    return !!token;
}
</file>

<file path=".gitignore">
# See https://help.github.com/articles/ignoring-files/ for more about ignoring files.

# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*
!.yarn/patches
!.yarn/plugins
!.yarn/releases
!.yarn/versions

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files (can opt-in for committing if needed)
.env*

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
</file>

<file path="AGENTS.md">
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
</file>

<file path="eslint.config.mjs">
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
</file>

<file path="next.config.ts">
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
</file>

<file path="package.json">
{
  "name": "skal4ble",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "@emotion/react": "^11.14.0",
    "@emotion/styled": "^11.14.1",
    "@mui/material": "^9.5.0",
    "@mui/x-charts": "^9.18.1",
    "@react-native-async-storage/async-storage": "^3.1.1",
    "@types/three": "^0.186.0",
    "axios": "^1.21.1",
    "framer-motion": "^14.3.0",
    "jwt-decode": "^4.0.0",
    "lucide-react": "^1.59.0",
    "next": "^16.4.5",
    "ogl": "^1.0.11",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-secure-storage": "^1.3.2",
    "three": "^0.186.1"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.3",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^8.57.1",
    "eslint-config-next": "^14.2.35",
    "postcss": "^8.5.31",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
</file>

<file path="postcss.config.mjs">
// postcss.config.mjs
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
</file>

<file path="README.md">
...
</file>

<file path="tsconfig.json">
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": [
      "dom",
      "dom.iterable",
      "esnext"
    ],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/*/.ts",
    ".next/dev/types/*/.ts",
    "**/*.mts",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": [
    "node_modules"
  ]
}
</file>

</files>
