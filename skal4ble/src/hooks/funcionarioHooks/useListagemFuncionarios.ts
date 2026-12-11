import { useState, useEffect, useMemo, useCallback } from "react";

import { Usuario } from "@/src/@types/usuarioTypes/usuario";
import { cargo } from "@/src/@types/usuarioTypes/cargo";
import { atuacao } from "@/src/@types/usuarioTypes/atuacao";
import { FilterField } from "@/src/components/ui/filter/FilterMenu";


import { atuacaoService } from "@/src/services/usuarioService/atuacaoService";
import { UsuarioService } from "@/src/services/usuarioService/UsuarioService";
import { cargoService } from "@/src/services/usuarioService/cargoService";

export type UsuarioItem = Usuario & {
  id?: string;
  name?: string;
  github?: string;
  role?: string;
  affinity?: string;
  canTeach?: boolean;
};

const INITIAL_FILTERS = {
  atuacao: "",
  cargo: "",
  canTeach: "",
};

const normalizeText = (text?: string | null): string =>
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

export function useListagemFuncionarios() {
  // Funcionários
  const [members, setMembers] = useState<UsuarioItem[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Dados para os filtros
  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

  // Carregamento e erro
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [recarregarTrigger, setRecarregarTrigger] = useState(0);
  const [isLoadingFilters, setIsLoadingFilters] = useState(true);

  // Pesquisa e filtros
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const recarregar = useCallback(() => {
    setRecarregarTrigger((valor) => valor + 1);
  }, []);

  // Carregar funcionários
  useEffect(() => {
    let ativo = true;

    async function fetchMembers() {
      try {
        setIsLoading(true);
        setLoadError(null);

        const cargoId = cargos.find((item) => normalizeText(item.nomeCargo) === filters.cargo)?.cargoId;
        const atuacaoId = atuacoes.find((item) => normalizeText(item.nomeAtuacao) === filters.atuacao)?.atuacaoId;
        const response = await UsuarioService.ListarUsuariosPaginado(page, pageSize, {
          search: searchQuery.trim() || undefined,
          cargoIds: cargoId ? [cargoId] : undefined,
          atuacaoIds: atuacaoId ? [atuacaoId] : undefined,
        });

        const formattedMembers: UsuarioItem[] = response.items.map((item: any) => {
          const nomeCargo =
            typeof item.cargo === "string"
              ? item.cargo
              : item.cargo?.nomeCargo ?? "Não definido";

          const nomeAtuacao =
            typeof item.atuacao === "string"
              ? item.atuacao
              : item.atuacao?.nomeAtuacao ?? "Não definido";

          const nomeUsuario = item.nomeUsuario ?? item.nome ?? "Sem nome";
          const aptoEnsinar = normalizeBoolean(
            item.aptoEnsinar ?? item.aptoAEnsinar
          );

          return {
            ...item,
            usuarioId: String(item.usuarioId ?? item.id ?? ""),
            nomeUsuario,
            cargo: nomeCargo,
            atuacao: nomeAtuacao,
            id: String(item.id ?? item.usuarioId ?? ""),
            name: nomeUsuario,
            github: item.nomeGit ?? item.nomeGithub ?? "",
            role: nomeCargo,
            affinity: nomeAtuacao,
            canTeach: aptoEnsinar,
          };
        });

        if (ativo) {
          setMembers(formattedMembers);
          setTotalItems(response.totalItems);
          setTotalPages(response.totalPages);
        }
      } catch (error) {
        console.error("Erro ao carregar funcionários:", error);
        if (ativo) {
          setLoadError("Não foi possível carregar os funcionários.");
        }
      } finally {
        if (ativo) {
          setIsLoading(false);
        }
      }
    }

    const timer = window.setTimeout(fetchMembers, 250);

    return () => {
      window.clearTimeout(timer);
      ativo = false;
    };
  }, [recarregarTrigger, page, pageSize, searchQuery, filters.cargo, filters.atuacao, cargos, atuacoes]);

  // Carregar cargos e atuações
  useEffect(() => {
    let ativo = true;

    async function fetchFilters() {
      try {
        setIsLoadingFilters(true);

        const [listaCargos, listaAtuacoes] = await Promise.all([
          cargoService.ListarCargo(),
          atuacaoService.ListarAtuacao(),
        ]);

        if (ativo) {
          setCargos(listaCargos);
          setAtuacoes(listaAtuacoes);
        }
      } catch (error) {
        console.error("Erro ao carregar cargos e atuações:", error);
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

  // Campos dinâmicos do FilterMenu
  const filterFields: FilterField[] = useMemo(
    () => [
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
    ],
    [atuacoes, cargos]
  );

  const handleFilterChange = useCallback((key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value === "nenhum" ? "" : value,
    }));
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  // Filtrar funcionários
  const filteredMembers = useMemo(() => {
    const normalizedSearch = normalizeText(searchQuery);

    return members.filter((member) => {
      if (normalizedSearch) {
        const matchesName = normalizeText(member.nomeUsuario).includes(
          normalizedSearch
        );
        const matchesGithub = normalizeText(member.github ?? "").includes(
          normalizedSearch
        );
        const matchesEmail = normalizeText(member.emailPessoal ?? "").includes(
          normalizedSearch
        );
        const matchesCargo = normalizeText(member.cargo ?? "").includes(
          normalizedSearch
        );
        const matchesAtuacao = normalizeText(member.atuacao ?? "").includes(
          normalizedSearch
        );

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

      if (filters.atuacao) {
        if (normalizeText(member.atuacao) !== filters.atuacao) {
          return false;
        }
      }

      if (filters.cargo) {
        if (normalizeText(member.cargo) !== filters.cargo) {
          return false;
        }
      }

      if (filters.canTeach) {
        const isMentor = Boolean(member.canTeach);
        if (filters.canTeach === "sim" && !isMentor) return false;
        if (filters.canTeach === "nao" && isMentor) return false;
      }

      return true;
    });
  }, [searchQuery, filters, members]);

  const atualizarBusca = useCallback((valor: string) => {
    setSearchQuery(valor);
    setPage(1);
  }, []);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(Math.max(1, Math.min(nextPage, Math.max(totalPages, 1))));
  }, [totalPages]);

  const handlePageSizeChange = useCallback((size: number) => {
    setPageSize(size);
    setPage(1);
  }, []);

  return {
    filteredMembers,
    page,
    pageSize,
    totalItems,
    totalPages,
    handlePageChange,
    handlePageSizeChange,
    isLoading,
    isLoadingFilters,
    loadError,
    recarregar,
    searchQuery,
    setSearchQuery: atualizarBusca,
    filters,
    filterFields,
    handleFilterChange,
    handleClearFilters,
  };
}
