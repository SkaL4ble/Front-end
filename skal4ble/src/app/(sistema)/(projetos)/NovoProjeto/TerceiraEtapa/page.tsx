"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ListaF } from "@/src/components/ui/(listas)/lista-funcionarios/lista";
import { Usuario } from "@/src/@types/usuario";
import {
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
  limparDraftNovoProjeto,
} from "@/src/@types/novo-projeto-draft";

type MemberItem = Usuario & {
  canTeach?: boolean;
  train?: string;
  projectType?: string;
};

const mockMembers: MemberItem[] = [
  { usuarioId: "2", nomeUsuario: "Mariana Silva", emailPessoal: "mariana.silva@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "DEV Sênior", atuacao: "Back-End", imagem: "/avatars/kayo.png", canTeach: true, projectType: "Nivelamento" },
  { usuarioId: "3", nomeUsuario: "Lucas Andrade", emailPessoal: "lucas.andrade@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "DEV Júnior", atuacao: "Front-End", imagem: "/avatars/kayo.png", canTeach: false, projectType: "Eficiência" },
  { usuarioId: "4", nomeUsuario: "Beatriz Costa", emailPessoal: "beatriz.costa@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "Tech Lead", atuacao: "Full-Stack", imagem: "/avatars/kayo.png", canTeach: true, projectType: "Nivelamento" },
  { usuarioId: "5", nomeUsuario: "Rafael Mendes", emailPessoal: "rafael.mendes@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "DEV Pleno", atuacao: "Back-End", imagem: "/avatars/kayo.png", canTeach: true, projectType: "Eficiência" },
  { usuarioId: "6", nomeUsuario: "Camila Rocha", emailPessoal: "camila.rocha@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "DEV Júnior", atuacao: "Front-End", imagem: "/avatars/kayo.png", canTeach: false, projectType: "Nivelamento" },
  { usuarioId: "7", nomeUsuario: "Gabriel Oliveira", emailPessoal: "gabriel.oliveira@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "DEV Sênior", atuacao: "Full-Stack", imagem: "/avatars/kayo.png", canTeach: true, projectType: "Eficiência" },
  { usuarioId: "8", nomeUsuario: "Larissa Ferreira", emailPessoal: "larissa.ferreira@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "DEV Pleno", atuacao: "Front-End", imagem: "/avatars/kayo.png", canTeach: false, projectType: "Nivelamento" },
  { usuarioId: "9", nomeUsuario: "Thiago Almeida", emailPessoal: "thiago.almeida@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "DEV Júnior", atuacao: "Back-End", imagem: "/avatars/kayo.png", canTeach: false, projectType: "Eficiência" },
  { usuarioId: "10", nomeUsuario: "Fernanda Souza", emailPessoal: "fernanda.souza@skal4ble.dev", tipoUsuario: "Colaborador", cargo: "Tech Lead", atuacao: "Back-End", imagem: "/avatars/kayo.png", canTeach: true, projectType: "Nivelamento" },
];

const normalizeText = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

const INITIAL_FILTERS = {
  affinity: "",
  role: "",
  canTeach: "",
};

type FilterKey = keyof typeof INITIAL_FILTERS;

export default function TerceiraEtapa() {
  const router = useRouter();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const filtersRef = useRef<HTMLDivElement>(null);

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

  const activeFiltersCount = Object.values(filters).filter(Boolean).length;

  const handleFilterChange = (key: FilterKey, value: string) => {
    const normalizedValue = value === "nenhum" ? "" : value;
    setFilters((prev) => ({ ...prev, [key]: normalizedValue }));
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

    return mockMembers.filter((member) => {
      if (normalizedSearch) {
        const matchesName = normalizeText(member.nomeUsuario ?? "").includes(
          normalizedSearch
        );
        const matchesRoleText = normalizeText(member.cargo ?? "").includes(
          normalizedSearch
        );
        if (!matchesName && !matchesRoleText) return false;
      }

      if (
        filters.affinity &&
        normalizeText(member.atuacao ?? "") !== filters.affinity
      ) {
        return false;
      }
      if (filters.role && normalizeText(member.cargo ?? "") !== filters.role) {
        return false;
      }

      if (filters.canTeach) {
        const isMentor = Boolean(member.canTeach);
        if (filters.canTeach === "sim" && !isMentor) return false;
        if (filters.canTeach === "nao" && isMentor) return false;
      }

      return true;
    });
  }, [searchQuery, filters]);

  const membersForList = useMemo(
    () =>
      filteredMembers.map((member) => ({
        ...member,
        train: member.train ?? (member.canTeach ? "Sim" : "Não"),
      })),
    [filteredMembers]
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (filtersRef.current && !filtersRef.current.contains(event.target as Node)) {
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

  const handleVoltarParaEtapa2 = () => {
    persistirEtapa3(selectedMemberIds);
    router.push("/NovoProjeto/SegundaEtapa");
  };

  const handleCadastrar = async () => {
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const draft = carregarDraftNovoProjeto();
      const payloadFinal = {
        ...draft.etapa1,
        ...draft.etapa2,
        membroIds: selectedMemberIds,
      };

      // 1. Chamar POST de criação do projeto no SkaL4ble com payloadFinal e obter o ID criado
      // 2. Chamar POST /api/SonarQube/projetos/local vinculando o projeto criado
      void payloadFinal;

      limparDraftNovoProjeto();
      router.push("/Projetos");
    } catch {
      setSubmitError(
        "Não foi possível concluir o cadastro. Verifique os dados ou tente novamente."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <header className="header-form">
        <h1>Cadastro de Projeto — Equipe e Finalização</h1>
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
              ×
            </button>
          )}
        </div>

        <div ref={filtersRef} className="filter-wrapper">
          <button
            type="button"
            className="filter-toggle-btn"
            onClick={() => setIsFiltersOpen((prev) => !prev)}
            aria-expanded={isFiltersOpen}
            aria-controls="menu-filtros-funcionarios"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <line x1="7" y1="12" x2="17" y2="12" />
              <line x1="10" y1="18" x2="14" y2="18" />
            </svg>

            <span>Filtros</span>

            {activeFiltersCount > 0 && (
              <span className="filter-badge">{activeFiltersCount}</span>
            )}

            <img
              src="/icon/IDown.svg"
              alt=""
              className={`button-icon filter-chevron ${isFiltersOpen ? "open" : ""}`}
            />
          </button>

          {isFiltersOpen && (
            <div
              id="menu-filtros-funcionarios"
              className="filters-dropdown"
              role="region"
              aria-label="Filtros de funcionários"
            >
              <div className="filters-dropdown-header">
                <span>Filtrar por</span>
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    className="filters-clear-btn"
                    onClick={handleClearFilters}
                  >
                    Limpar
                  </button>
                )}
              </div>

              <div className="campo-select">
                <select
                  className="select"
                  value={filters.affinity}
                  onChange={(e) => handleFilterChange("affinity", e.target.value)}
                >
                  <option value="" disabled hidden>Atuação</option>
                  <option value="nenhum">Nenhum</option>
                  <option value="back-end">Back-End</option>
                  <option value="full-stack">Full-Stack</option>
                  <option value="front-end">Front-End</option>
                </select>
                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>

              <div className="campo-select">
                <select
                  className="select"
                  value={filters.role}
                  onChange={(e) => handleFilterChange("role", e.target.value)}
                >
                  <option value="" disabled hidden>Cargo</option>
                  <option value="nenhum">Nenhum</option>
                  <option value="dev junior">DEV Júnior</option>
                  <option value="dev pleno">DEV Pleno</option>
                  <option value="dev senior">DEV Sênior</option>
                  <option value="tech lead">Tech Lead</option>
                </select>
                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>

              <div className="campo-select">
                <select
                  className="select"
                  value={filters.canTeach}
                  onChange={(e) => handleFilterChange("canTeach", e.target.value)}
                >
                  <option value="" disabled hidden>Apto a Ensinar</option>
                  <option value="nenhum">Nenhum</option>
                  <option value="sim">Sim</option>
                  <option value="nao">Não</option>
                </select>
                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>
            </div>
          )}
        </div>
      </div>

      <section
        className="flex-1"
        style={{
          minHeight: 0,
          width: "100%",
          height: "100%",
          overflowY: "auto",
          scrollbarGutter: "stable",
          padding: "0.25rem 0.5rem 0.25rem 0.25rem",
        }}
      >
        <ListaF
          members={membersForList}
          selectedMemberIds={selectedMemberIds}
          onToggleMember={handleToggleMember}
        />
      </section>

      {submitError && (
        <p role="alert" style={{ color: "#f87171", fontSize: "0.875rem", marginTop: "0.5rem" }}>
          {submitError}
        </p>
      )}

      <div className="form-actions">
        <button
          type="button"
          onClick={handleVoltarParaEtapa2}
          disabled={isSubmitting}
          className="big-button-voltar"
        >
          Voltar
        </button>
        <button
          type="button"
          onClick={handleCadastrar}
          disabled={isSubmitting}
          className="big-button"
        >
          {isSubmitting ? "Cadastrando..." : "Cadastrar"}
        </button>
      </div>
    </>
  );
}