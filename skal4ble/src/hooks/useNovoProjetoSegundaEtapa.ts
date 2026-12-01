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

    router.push("/NovoProjeto/PrimeiraEtapa");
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