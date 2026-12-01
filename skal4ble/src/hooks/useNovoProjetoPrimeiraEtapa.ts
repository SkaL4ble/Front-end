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