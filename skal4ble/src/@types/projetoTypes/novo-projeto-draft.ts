import { Tecnologia } from "../tecnologiaTypes/tecnologia";
import { DocumentacaoProjeto } from "./projeto";

export type TipoLinkDocumentacao = "download" | "redirect";

export interface LinkDocumentacao {
  id: string;
  url: string;
}

export interface Etapa1ProjetoData {
  nome: string;
  tipo: number;
  prazo: string;
  status: number;
  linkRepositorio: string;
}

export interface Etapa2EscopoData {
  descricao: string;
  documentacoes: DocumentacaoProjeto[];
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

export interface DraftAtualizarProjeto<TEtapa3 = Etapa3EquipeData> {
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