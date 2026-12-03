"use client";

import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ListaP } from "@/src/components/ui/(listas)/lista-projetos/lista";
import { Projeto } from "@/src/@types/projeto";
import { projetoService } from "@/src/services/api/projetoService";
import FilterMenu, { FilterField } from "@/src/components/ui/filter/FilterMenu";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

const normalizeText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const parseDateSafe = (dateStr?: string | null) => {
  if (!dateStr || dateStr === "N/A") return NaN;

  if (dateStr.includes("/")) {
    const [day, month, year] = dateStr.split("/").map(Number);
    if (!day || !month || !year) return NaN;
    return new Date(year, month - 1, day).getTime();
  }

  const parsed = Date.parse(dateStr);
  if (Number.isNaN(parsed)) return NaN;
  const d = new Date(parsed);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
};

const INITIAL_FILTERS = {
  createdAt: "",
  deadline: "",
  collaborators: "",
  type: "",
  status: "",
};

const PROJECT_FILTER_FIELDS: FilterField[] = [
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

export default function ListagemProjetos() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const jaAutenticouGitHub = useRef(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [projects, setProjects] = useState<Projeto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime());
  }, []);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await projetoService.ListarProjetos();
      setProjects(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Não foi possível carregar os projetos."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fluxo inicial: verifica se veio do GitHub (?code=...) antes de buscar os projetos
  useEffect(() => {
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

        // Limpa "?code=..." da URL e carrega os projetos já autenticado
        router.replace("/ListaProjetos");
        await fetchProjects();
      } catch (err) {
        console.error(err);
        router.replace("/login?error=github_failed");
      }
    }

    finalizarLoginGitHub();
  }, [searchParams, router, fetchProjects]);

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const filteredProjects = useMemo(() => {
    const normalizedSearch = normalizeText(searchQuery);

    return projects.filter((project) => {
      if (normalizedSearch) {
        const matchesName = normalizeText(project.nome ?? "").includes(normalizedSearch);
        if (!matchesName) return false;
      }

      if (filters.createdAt && today !== null) {
        const createdTime = parseDateSafe(project.dataCriacao);
        if (Number.isNaN(createdTime)) return false;
        const daysAgo = Math.floor((today - createdTime) / MS_PER_DAY);

        if (filters.createdAt === "7d" && (daysAgo < 0 || daysAgo > 7)) return false;
        if (filters.createdAt === "30d" && (daysAgo < 0 || daysAgo > 30)) return false;
        if (filters.createdAt === "90d" && (daysAgo < 0 || daysAgo > 90)) return false;
        if (filters.createdAt === "mais-90d" && daysAgo <= 90) return false;
      }

      if (filters.deadline && today !== null) {
        const deadlineTime = parseDateSafe(project.prazo);
        const isCompleted =
          normalizeText(project.status ?? "").startsWith("concluid");

        if (Number.isNaN(deadlineTime)) {
          return false;
        }

        const daysUntil = Math.floor((deadlineTime - today) / MS_PER_DAY);

        if (filters.deadline === "atrasados" && (daysUntil >= 0 || isCompleted)) return false;
        if (filters.deadline === "7d" && (daysUntil < 0 || daysUntil > 7)) return false;
        if (filters.deadline === "30d" && (daysUntil < 0 || daysUntil > 30)) return false;
        if (filters.deadline === "mais-30d" && daysUntil <= 30) return false;
      }

      if (filters.collaborators) {
        const count = Number(project.quantidadeColaboradores ?? 0);
        if (filters.collaborators === "na" && count !== 0) return false;
        if (filters.collaborators === "1-4" && (count < 1 || count > 4)) return false;
        if (filters.collaborators === "5-8" && (count < 5 || count > 8)) return false;
        if (filters.collaborators === "9+" && count < 9) return false;
      }

      if (filters.type) {
        const normalizedType = normalizeText(project.nomeTipo ?? "");
        if (filters.type === "eficiencia" && !normalizedType.includes("eficiencia")) {
          return false;
        }
        if (filters.type === "nivelamento" && !normalizedType.includes("nivelamento")) {
          return false;
        }
      }

      if (filters.status) {
        const normalizedStatus = normalizeText(project.status ?? "");
        const deadlineTime = parseDateSafe(project.prazo);
        const isCompleted = normalizedStatus.startsWith("concluid");
        const isOverdue =
          normalizedStatus.startsWith("atrasad") ||
          (!isCompleted &&
            today !== null &&
            !Number.isNaN(deadlineTime) &&
            deadlineTime < today);

        if (filters.status === "em andamento" && !normalizedStatus.includes("andamento")) {
          return false;
        }
        if (filters.status === "atrasados" && !isOverdue) {
          return false;
        }
        if (filters.status === "concluidos" && !isCompleted) {
          return false;
        }
      }

      return true;
    });
  }, [searchQuery, filters, projects, today]);

  return (
    <>
      <header className="header-projetos">
        <h1>Lista de Projetos</h1>
      </header>

      <div className="projetos-controls">
        <div className="campo-form header-search">
          <img src="/icon/IPesquisa.svg" alt="" className="input-icon" />
          <input
            type="text"
            id="pesquisa"
            className="input"
            placeholder=" "
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <label htmlFor="pesquisa" className="label">
            Pesquise...
          </label>

          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery("")}
              aria-label="Limpar pesquisa"
            >
            </button>
          )}
        </div>

        <FilterMenu
          id="menu-filtros-projetos"
          ariaLabel="Filtros de projetos"
          fields={PROJECT_FILTER_FIELDS}
          values={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />
      </div>

      <section
        className="row flex-1"
        style={{ minHeight: 0, alignItems: "stretch" }}
      >
        <div style={{ flex: 1, minWidth: 0, height: "95%" }}>
          {loading && (
            <div className="panel-enter py-4" role="status" aria-live="polite">
              <p className="api-status-text api-status-loading api-status-dots">
                Carregando projetos
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="panel-enter flex flex-col gap-4 py-4" role="alert">
              <p className="api-status-text">{error}</p>
              <button
                type="button"
                onClick={fetchProjects}
                className="big-button"
                style={{ width: "fit-content", padding: "0.55rem 1.5rem" }}
              >
                Tentar novamente
              </button>
            </div>
          )}

          {!loading && !error && <ListaP projects={filteredProjects} />}
        </div>
      </section>
    </>
  );
}
