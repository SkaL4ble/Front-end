import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Usuario } from "@/src/@types/usuario";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";
import { UsuarioService } from "@/src/services/api/UsuarioService";
import { cargoService } from "@/src/services/api/cargoService";
import { atuacaoService } from "@/src/services/api/atuacaoService";
import {
  carregarDraftNovoProjeto,
  limparDraftNovoProjeto,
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
  const searchParams = useSearchParams();
  const projetoId = searchParams.get("id");
  const modoEdicao = Boolean(projetoId);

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

    if (modoEdicao && projetoId) {
      router.push(
        `/NovoProjeto/SegundaEtapa?id=${encodeURIComponent(projetoId)}`
      );
      return;
    }

    router.push("/NovoProjeto/SegundaEtapa");
  };
  const handleCadastrar = async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      persistirEtapa3(selectedMemberIds);
      const draftAtualizado = carregarDraftNovoProjeto();

      if (modoEdicao && projetoId) {
        await projetoService.atualizarProjeto(
          projetoId,
          draftAtualizado
        );

        limparDraftNovoProjeto();

        router.push(
          `/DetalhesProjeto/${encodeURIComponent(projetoId)}`
        );

        return;
      }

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
      if (!projetoIdCriado || !projetoSonarIdCriado) {
        try {
          const listaProjetos = await projetoService.ListarProjetos();
          const nomeAlvo = normalizeText(draftAtualizado?.etapa1?.nome);
          const repoAlvo = normalizeText(
            draftAtualizado?.etapa1?.linkRepositorio
          );

          const encontrado = [...(listaProjetos ?? [])]
            .reverse()
            .find((p: any) => {
              const pId = String(p?.projetoId ?? p?.ProjetoId ?? "");
              if (
                projetoIdCriado &&
                pId === String(projetoIdCriado)
              ) {
                return true;
              }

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
    modoEdicao,
    projetoId,
  };
}