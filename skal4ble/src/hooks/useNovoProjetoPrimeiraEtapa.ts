import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { StatusProjeto, TipoProjeto } from "@/src/@types/projeto";
import { StatusProjetoService } from "@/src/services/api/statusProjetoService";
import { TipoProjetoService } from "@/src/services/api/tipoProjetoService";
import { Tecnologia } from "../@types/tecnologia";
import { tecnologiaService } from "../services/api/tecnologiaService";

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
  const [linkRepositorio, setLinkRepositorio] = useState("");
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

  useEffect(() => {
    carregarInformacoes();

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

  // Mantém value como string para compatibilidade com CustomSelect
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

  // Objetos completos das tecnologias selecionadas (para renderizar os nomes nas tags)
  const selectedTechObjects = listaTecnologias.filter((tech) =>
    selectedTechs.includes(tech.tecnologiaId)
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const dadosProjeto = {
      nome,
      tipoProjetoId: Number(tipo),
      statusProjetoId: Number(status),
      tecnologias: selectedTechs,
      prazo,
      linkRepositorio,
    };

    console.log("Dados validados:", dadosProjeto);
    router.push("NovoProjeto/SegundaEtapa");
  };

  const handleVoltar = () => {
    router.back();
  };

  return {
    // Campos do formulário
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

    // Opções e loading
    opcoesTipos,
    opcoesStatus,
    carregandoDados,

    // Multiselect de tecnologias
    multiselectRef,
    isTechOpen,
    setIsTechOpen,
    techSearch,
    setTechSearch,
    filteredTechs,
    toggleTech,
    removeTech,
    limparTechs,

    // Ações
    handleSubmit,
    handleVoltar,
  };
}