import { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Usuario } from "@/src/@types/usuario";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";
import { UsuarioService } from "@/src/services/UsuarioService";
import { cargoService } from "@/src/services/cargoService";
import { atuacaoService } from "@/src/services/atuacaoService";
import {
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
} from "@/src/@types/novo-projeto-draft";
import { projetoService } from "@/src/services/api/projetoService";

export type UsuarioItem = Omit<Usuario, "cargo" | "atuacao"> & {
  cargo: string;
  atuacao: string;
  id: string;
  github?: string;
  nomeGithub?: string;
  avatarUrl?: string;
  fotoPerfil?: string | null;
  canTeach: boolean;
  train: string;
  aptoEnsinar?: boolean;
  aptoAEnsinar?: boolean;
};

export type MemberItem = UsuarioItem & {
  projectType?: string;
};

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

function obterCargo(cargo: unknown): string {
  if (typeof cargo === "string") {
    return cargo || "Não definido";
  }

  if (cargo && typeof cargo === "object" && "nomeCargo" in cargo) {
    return String(cargo.nomeCargo || "Não definido");
  }

  return "Não definido";
}

function obterAtuacao(atuacao: unknown): string {
  if (typeof atuacao === "string") {
    return atuacao || "Não definido";
  }

  if (atuacao && typeof atuacao === "object" && "nomeAtuacao" in atuacao) {
    return String(atuacao.nomeAtuacao || "Não definido");
  }

  return "Não definido";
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
  affinity: "",
  role: "",
  canTeach: "",
};

export type FilterKey = keyof typeof INITIAL_FILTERS;

export function useNovoProjetoTerceiraEtapa() {
  const router = useRouter();
  const filtersRef = useRef<HTMLDivElement>(null);

  // Funcionários e opções de filtro
  const [usuarios, setUsuarios] = useState<MemberItem[]>([]);
  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

  // Estados de carregamento
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingFilters, setIsLoadingFilters] = useState(true);

  // Pesquisa e filtros
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Seleção de funcionários
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);

  // Submissão e erros
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Carrega os funcionários salvos no rascunho
  useEffect(() => {
    const draft = carregarDraftNovoProjeto();

    const etapa3Draft = draft.etapa3 as {
      selectedMemberIds?: string[];
    };

    const savedIds = Array.isArray(etapa3Draft?.selectedMemberIds)
      ? etapa3Draft.selectedMemberIds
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

        const formattedMembers: MemberItem[] = listaUsuarios.map(
          (item: any) => {
            const nomeCargo = obterCargo(item.cargo);
            const nomeAtuacao = obterAtuacao(item.atuacao);
            const nomeUsuario = item.nomeUsuario ?? item.nome ?? "Sem nome";
            const aptoEnsinar = normalizeBoolean(
              item.aptoEnsinar ?? item.aptoAEnsinar
            );
            const imagem = obterImagem(item.fotoPerfil ?? item.imagem);

            return {
              ...item,
              usuarioId: String(item.usuarioId ?? item.id ?? ""),
              id: String(item.usuarioId ?? item.id ?? ""),
              nomeUsuario,
              name: nomeUsuario,
              cargo: nomeCargo,
              atuacao: nomeAtuacao,
              github: item.nomeGithub ?? "",
              nomeGithub: item.nomeGithub ?? "",
              imagem,
              fotoPerfil: imagem,
              avatarUrl: imagem,
              canTeach: aptoEnsinar,
              train: aptoEnsinar ? "Sim" : "Não",
            };
          }
        );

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

  const handleToggleMember = (memberId: string) => {
    setSelectedMemberIds((prev) => {
      const updated = prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId];

      persistirEtapa3(updated);
      return updated;
    });
  };

  const filteredMembers = useMemo(() => {
    const normalizedSearch = normalizeText(searchQuery);

    return usuarios.filter((usuario) => {
      if (normalizedSearch) {
        const matchesName = normalizeText(usuario.nomeUsuario).includes(
          normalizedSearch
        );
        const matchesGithub = normalizeText(usuario.github).includes(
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

      if (filters.affinity) {
        if (normalizeText(usuario.atuacao) !== filters.affinity) {
          return false;
        }
      }

      if (filters.role) {
        if (normalizeText(usuario.cargo) !== filters.role) {
          return false;
        }
      }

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

      await projetoService.cadastrarProjeto(draftAtualizado);

      router.push("/ListaProjetos");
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

  return {
    // Listas e carregamento
    usuarios,
    cargos,
    atuacoes,
    membersForList,
    isLoading,
    isLoadingFilters,
    loadError,

    // Pesquisa e filtros
    filtersRef,
    isFiltersOpen,
    setIsFiltersOpen,
    searchQuery,
    setSearchQuery,
    filters,
    activeFiltersCount,
    handleFilterChange,
    handleClearFilters,

    // Seleção e cadastro
    selectedMemberIds,
    handleToggleMember,
    isSubmitting,
    submitError,
    handleVoltarParaEtapa2,
    handleCadastrar,
  };
}