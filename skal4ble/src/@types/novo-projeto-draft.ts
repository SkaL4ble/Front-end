export type TipoLinkDocumentacao = "download" | "redirect";

export interface LinkDocumentacao {
  id: string;
  url: string;
}

export interface Etapa1ProjetoData {
  nome: string;
  tipo: string;
  tecnologias: string[];
  prazo: string;
  status: string;
  linkRepositorio: string;
}

export interface Etapa2EscopoData {
  descricao: string;
  documentacoes: LinkDocumentacao[];
}

export interface DraftNovoProjeto<TEtapa3 = Record<string, unknown>> {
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
    tipo: "",
    tecnologias: [],
    prazo: "",
    status: "",
    linkRepositorio: "",
  },
  etapa2: {
    descricao: "",
    documentacoes: [],
  },
  etapa3: {},
};

export function carregarDraftNovoProjeto(): DraftNovoProjeto {
  if (typeof window === "undefined") return initialDraftNovoProjeto;

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return initialDraftNovoProjeto;
    const parsed = JSON.parse(raw) as Partial<DraftNovoProjeto>;

    return {
      etapaAtual: parsed.etapaAtual ?? 1,
      etapa1: { ...initialDraftNovoProjeto.etapa1, ...parsed.etapa1 },
      etapa2: { ...initialDraftNovoProjeto.etapa2, ...parsed.etapa2 },
      etapa3: { ...initialDraftNovoProjeto.etapa3, ...parsed.etapa3 },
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