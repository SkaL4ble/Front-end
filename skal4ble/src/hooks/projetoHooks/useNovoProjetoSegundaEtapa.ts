import { useState, useEffect } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import {
  LinkDocumentacao,
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
} from "@/src/@types/projetoTypes/novo-projeto-draft";
import { DocumentacaoProjeto } from "@/src/@types/projetoTypes/projeto";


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

  const searchParams = useSearchParams();
const projetoId = searchParams.get("id");

  const [descricao, setDescricao] = useState<string>("");
  const [documentacoes, setDocumentacoes] = useState<DocumentacaoProjeto[]>([]);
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
    novasDocumentacoes: DocumentacaoProjeto[]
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

    const novoItem: DocumentacaoProjeto = {
      documentacaoId:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      documentacao: urlNormalizada,
    };

    const atualizada = [...documentacoes, novoItem];

    setDocumentacoes(atualizada);
    persistirEtapa2(descricao, atualizada);
    setUrlDoc("");
  };

  // Remover documentação
  const handleRemoverLink = (id: string) => {
    const atualizada = documentacoes.filter((item) => item.documentacaoId !== id);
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

  if (projetoId) {
    router.push(
      `/NovoProjeto?id=${encodeURIComponent(projetoId)}`
    );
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

const handleSubmit = (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  if (!descricao.trim()) {
    return;
  }

  const draftAtual = carregarDraftNovoProjeto();

  salvarDraftNovoProjeto({
    ...draftAtual,
    etapaAtual: 3,
    etapa2: {
      ...draftAtual.etapa2,
      descricao,
      documentacoes,
    },
  });

  if (projetoId) {
    router.push(
      `/NovoProjeto/TerceiraEtapa?id=${encodeURIComponent(projetoId)}`
    );
    return;
  }

  router.push("/NovoProjeto/TerceiraEtapa");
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