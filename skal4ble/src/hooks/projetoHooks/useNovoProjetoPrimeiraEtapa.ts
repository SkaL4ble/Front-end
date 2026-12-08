import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
} from "@/src/@types/projetoTypes/novo-projeto-draft";
import { Tecnologia } from "@/src/@types/tecnologiaTypes/tecnologia";
import { StatusProjeto, TipoProjeto } from "@/src/@types/projetoTypes/projeto";
import { StatusProjetoService } from "@/src/services/projetoService/statusProjetoService";
import { TipoProjetoService } from "@/src/services/projetoService/tipoProjetoService";
import { tecnologiaService } from "@/src/services/tecnologiaService/tecnologiaService";
import { projetoService } from "@/src/services/projetoService/projetoService";

function paraInputDate(valor?: string | null): string {
  if (!valor) return "";

  // já está em ISO (yyyy-MM-dd...)
  if (/^\d{4}-\d{2}-\d{2}/.test(valor)) return valor.slice(0, 10);

  // dd/MM/yyyy
  const [dia, mes, ano] = valor.split("/");
  return dia && mes && ano ? `${ano}-${mes}-${dia}` : "";
}

export function isValidGithubRepoUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return true; // Campo opcional; se vazio, permite avançar

  try {
    const parsed = new URL(trimmed);

    const isGithubDomain =
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      (parsed.hostname === "github.com" || parsed.hostname === "www.github.com");

    if (!isGithubDomain) return false;

    const pathParts = parsed.pathname
      .replace(/\.git$/i, "")
      .split("/")
      .filter(Boolean);

    // Exige exatamente usuario/repositorio (ex: github.com/usuario/projeto)
    return pathParts.length === 2;
  } catch {
    return false;
  }
}

export function usePrimeiraEtapa() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const multiselectRef = useRef<HTMLDivElement>(null);

  const projetoId = searchParams.get("id");
  const modoEdicao = Boolean(projetoId);

  const [isTechOpen, setIsTechOpen] = useState(false);
  const [techSearch, setTechSearch] = useState("");

  const [listaTecnologias, setListaTecnologias] = useState<Tecnologia[]>([]);
  const [listaStatus, setListaStatus] = useState<StatusProjeto[]>([]);
  const [listaTipos, setListaTipos] = useState<TipoProjeto[]>([]);

  const [carregandoDados, setCarregandoDados] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);
  const [repoErro, setRepoErro] = useState<string | null>(null);

  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState("");
  const [status, setStatus] = useState("");
  const [linkRepositorio, setLinkRepositorio] = useState("");
  const [prazo, setPrazo] = useState("");
  const [selectedTechs, setSelectedTechs] = useState<Tecnologia[]>([]);

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        setCarregandoDados(true);
        setErro(null);

        const [
          responseStatus,
          responseTipos,
          responseTecnologias,
        ] = await Promise.all([
          StatusProjetoService.ListarStatusProjeto(),
          TipoProjetoService.ListarTiposProjeto(),
          tecnologiaService.ListarTecnologias(),
        ]);

        if (!ativo) return;

        setListaStatus(responseStatus);
        setListaTipos(responseTipos);
        setListaTecnologias(responseTecnologias);

        if (modoEdicao && projetoId) {
          const projeto = await projetoService.obterProjetoPorId(projetoId);

          salvarDraftNovoProjeto({
            etapaAtual: 1,
            etapa1: {
              nome: projeto.nome ?? "",
              tipo: projeto.tipoId ?? 0,
              status: projeto.statusId ?? 0,
              prazo: projeto.prazo ?? "",
              linkRepositorio: projeto.linkRepositorio ?? "",
              tecnologias: projeto.tecnologias ?? [],
            },
            etapa2: {
              descricao: projeto.descricao ?? "",
              documentacoes: projeto.documentacoes ?? [],
            },
            etapa3: {
              selectedMemberIds: (
                projeto.usuariosId ??
                projeto.usuariosIds ??
                []
              ).map(String),
            },
          });

          if (!ativo) return;

          setNome(projeto.nome ?? "");
          setTipo(projeto.tipoId ? String(projeto.tipoId) : "");
          setStatus(projeto.statusId ? String(projeto.statusId) : "");
          setPrazo(paraInputDate(projeto.prazo));
          setLinkRepositorio(projeto.linkRepositorio ?? "");
          setSelectedTechs(projeto.tecnologias ?? []);
        } else {
          const draft = carregarDraftNovoProjeto();

          setNome(draft.etapa1.nome ?? "");
          setTipo(draft.etapa1.tipo ? String(draft.etapa1.tipo) : "");
          setStatus(draft.etapa1.status ? String(draft.etapa1.status) : "");
          setPrazo(paraInputDate(draft.etapa1.prazo));
          setLinkRepositorio(draft.etapa1.linkRepositorio ?? "");
          setSelectedTechs(draft.etapa1.tecnologias ?? []);
        }
      } catch (error) {
        console.error("Erro ao carregar dados do projeto:", error);
        setErro("Não foi possível carregar os dados do projeto.");
      } finally {
        if (ativo) {
          setCarregandoDados(false);
        }
      }
    }

    carregarDados();

    function handleClickOutside(event: MouseEvent) {
      if (
        multiselectRef.current &&
        !multiselectRef.current.contains(event.target as Node)
      ) {
        setIsTechOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsTechOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      ativo = false;
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [modoEdicao, projetoId]);

  const opcoesTipos = listaTipos.map((item) => ({
    value: String(item.tipoProjetoId),
    label: item.nomeTipoProjeto,
  }));

  const opcoesStatus = listaStatus.map((item) => ({
    value: String(item.statusProjetoId),
    label: item.nomeStatusProjeto,
  }));

  const toggleTech = (tech: Tecnologia) => {
    setSelectedTechs((prev) =>
      prev.some((t) => t.tecnologiaId === tech.tecnologiaId)
        ? prev.filter((t) => t.tecnologiaId !== tech.tecnologiaId)
        : [...prev, tech]
    );
  };

  const removeTech = (tech: Tecnologia, event: React.MouseEvent) => {
    event.stopPropagation();
    setSelectedTechs((prev) =>
      prev.filter((t) => t.tecnologiaId !== tech.tecnologiaId)
    );
  };

  const limparTechs = () => {
    setSelectedTechs([]);
  };

  const filteredTechs = listaTecnologias.filter((tech) =>
    tech.nomeTecnologia.toLowerCase().includes(techSearch.toLowerCase())
  );

  const selectedTechObjects = listaTecnologias.filter((tech) =>
    selectedTechs.some((t) => t.tecnologiaId === tech.tecnologiaId)
  );

  const handleLinkRepositorioChange = (valor: string) => {
    setLinkRepositorio(valor);
    if (repoErro) {
      setRepoErro(null);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (linkRepositorio.trim() && !isValidGithubRepoUrl(linkRepositorio)) {
      setRepoErro(
        "Informe um link válido de repositório do GitHub (ex: https://github.com/usuario/repositorio)."
      );
      return;
    }

    setRepoErro(null);

    const draftAtual = carregarDraftNovoProjeto();

    salvarDraftNovoProjeto({
      ...draftAtual,
      etapaAtual: 2,
      etapa1: {
        ...draftAtual.etapa1,
        nome,
        tipo: Number(tipo),
        status: Number(status),
        tecnologias: selectedTechs,
        prazo,
        linkRepositorio: linkRepositorio.trim(),
      },
    });

    router.push(
      modoEdicao
        ? `/NovoProjeto/SegundaEtapa?id=${encodeURIComponent(projetoId!)}`
        : "/NovoProjeto/SegundaEtapa"
    );
  };

  function handleVoltar() {
    router.back();
  }

  return {
    nome,
    setNome,
    tipo,
    setTipo,
    status,
    setStatus,
    linkRepositorio,
    setLinkRepositorio: handleLinkRepositorioChange,
    repoErro,
    prazo,
    setPrazo,
    selectedTechs,
    selectedTechObjects,
    opcoesTipos,
    opcoesStatus,
    carregandoDados,
    salvando,
    erro,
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
    modoEdicao,
  };
}