import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { FilterField } from "@/src/components/ui/filter/FilterMenu";
import { projetoService } from "@/src/services/projetoService/projetoService";
import { ProjetoListagem } from "@/src/@types/projetoTypes/projeto";

const INITIAL_FILTERS = {
  createdAt: "",
  deadline: "",
  collaborators: "",
  type: "",
  status: "",
};

export const PROJECT_FILTER_FIELDS: FilterField[] = [
  {
    key: "createdAt",
    label: "Criação",
    placeholder: "Todas as datas",
    options: [
      { value: "7d", label: "Últimos 7 dias" },
      { value: "30d", label: "Últimos 30 dias" },
      { value: "90d", label: "Últimos 3 meses" },
      { value: "mais-90d", label: "Mais de 3 meses" },
    ],
  },
  {
    key: "deadline",
    label: "Prazo",
    placeholder: "Todos os prazos",
    options: [
      { value: "atrasados", label: "Atrasados" },
      { value: "7d", label: "Próximos 7 dias" },
      { value: "30d", label: "Próximos 30 dias" },
      { value: "mais-30d", label: "Mais de 30 dias" },
    ],
  },
  {
    key: "collaborators",
    label: "N° de Colaboradores",
    placeholder: "Qualquer quantidade",
    options: [
      { value: "na", label: "0" },
      { value: "1-4", label: "1-4" },
      { value: "5-8", label: "5-8" },
      { value: "9+", label: "9+" },
    ],
  },
  {
    key: "type",
    label: "Tipo",
    placeholder: "Todos os tipos",
    options: [
      { value: "eficiencia", label: "Eficiência" },
      { value: "nivelamento", label: "Nivelamento" },
    ],
  },
  {
    key: "status",
    label: "Status",
    placeholder: "Todos os status",
    options: [
      { value: "em andamento", label: "Em Andamento" },
      { value: "atrasados", label: "Atrasados" },
      { value: "concluidos", label: "Concluídos" },
    ],
  },
];

export function useListagemProjetos() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jaAutenticouGitHub = useRef(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [projects, setProjects] = useState<ProjetoListagem[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projetoService.ListarProjetos({
        page,
        pageSize,
        search: searchQuery.trim() || undefined,
        createdAt: filters.createdAt || undefined,
        deadline: filters.deadline || undefined,
        collaborators: filters.collaborators || undefined,
        projectType:
          filters.type === "eficiencia"
            ? "eficiência"
            : filters.type || undefined,
        projectStatus: filters.status || undefined,
      });
      setProjects(Array.isArray(data.items) ? data.items : []);
      setTotalItems(data.totalItems ?? 0);
      setTotalPages(data.totalPages ?? 0);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Não foi possível carregar os projetos."
      );
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, searchQuery, filters]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
    const code = searchParams.get("code");

    if (!code) {
      fetchProjects();
      return;
    }

    if (jaAutenticouGitHub.current) return;
    jaAutenticouGitHub.current = true;

    async function finalizarLoginGitHub() {
      try {
        setLoading(true);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/github`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });

        if (!res.ok) throw new Error("Falha ao autenticar com GitHub");

        const data = await res.json();
        localStorage.setItem("token", data.token);

        router.replace("/ListaProjetos");
        await fetchProjects();
      } catch (err) {
        console.error(err);
        router.replace("/Login?error=github_failed");
      }
    }

    finalizarLoginGitHub();
    }, 250);

    return () => window.clearTimeout(timer);
  }, [searchParams, router, fetchProjects]);

  const handleFilterChange = useCallback((key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
    setPage(1);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  const filteredProjects = useMemo(() => projects, [projects]);

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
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
    searchQuery,
    setSearchQuery: handleSearchChange,
    filters,
    filterFields: PROJECT_FILTER_FIELDS,
    filteredProjects,
    page,
    pageSize,
    totalItems,
    totalPages,
    handlePageChange,
    handlePageSizeChange,
    loading,
    error,
    fetchProjects,
    handleFilterChange,
    handleClearFilters,
  };
}
