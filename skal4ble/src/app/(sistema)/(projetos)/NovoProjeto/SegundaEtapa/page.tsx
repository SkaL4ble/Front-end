
"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";

import { ListaF } from "@/src/components/ui/(listas)/lista-funcionarios/lista";

import { Usuario } from "@/src/@types/usuario";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";

import { UsuarioService } from "@/src/services/UsuarioService";
import { cargoService } from "@/src/services/cargoService";
import { atuacaoService } from "@/src/services/atuacaoService";

import {
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
  limparDraftNovoProjeto,
} from "@/src/@types/novo-projeto-draft";

// ==========================================
// TIPAGENS
// ==========================================

type UsuarioItem = Omit<Usuario, "cargo" | "atuacao"> & {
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

type MemberItem = UsuarioItem & {
  projectType?: string;
};

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

// Normaliza textos para comparação
const normalizeText = (text?: string | null) =>
  (text ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

// Converte valores para boolean
const normalizeBoolean = (value: unknown): boolean => {
  if (typeof value === "boolean") return value;

  if (typeof value === "number") return value !== 0;

  const normalized = normalizeText(String(value ?? ""));

  return ["true", "1", "sim", "yes"].includes(normalized);
};

// Obtém o nome do cargo
function obterCargo(cargo: unknown): string {
  if (typeof cargo === "string") {
    return cargo || "Não definido";
  }

  if (cargo && typeof cargo === "object" && "nomeCargo" in cargo) {
    return String(cargo.nomeCargo || "Não definido");
  }

  return "Não definido";
}

// Obtém o nome da atuação
function obterAtuacao(atuacao: unknown): string {
  if (typeof atuacao === "string") {
    return atuacao || "Não definido";
  }

  if (atuacao && typeof atuacao === "object" && "nomeAtuacao" in atuacao) {
    return String(atuacao.nomeAtuacao || "Não definido");
  }

  return "Não definido";
}

// Trata as imagens dos funcionários
function obterImagem(imagem: unknown): string {
  if (!imagem || typeof imagem !== "string") {
    return "/avatars/kayo.png";
  }

  const valor = imagem.trim();

  if (!valor) return "/avatars/kayo.png";

  // Imagem já formatada
  if (valor.startsWith("data:image/")) {
    return valor;
  }

  // URL ou caminho local
  if (
    valor.startsWith("http://") ||
    valor.startsWith("https://") ||
    valor.startsWith("/")
  ) {
    return valor;
  }

  // Base64 PNG
  if (valor.startsWith("iVBORw0KGgo")) {
    return `data:image/png;base64,${valor}`;
  }

  // Base64 JPEG
  if (valor.startsWith("/9j/")) {
    return `data:image/jpeg;base64,${valor}`;
  }

  // Base64 GIF
  if (valor.startsWith("R0lGOD")) {
    return `data:image/gif;base64,${valor}`;
  }

  // Base64 WEBP
  if (valor.startsWith("UklGR")) {
    return `data:image/webp;base64,${valor}`;
  }

  return "/avatars/kayo.png";
}

// ==========================================
// FILTROS
// ==========================================

const INITIAL_FILTERS = {
  affinity: "",
  role: "",
  canTeach: "",
};

type FilterKey = keyof typeof INITIAL_FILTERS;

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function TerceiraEtapa() {
  const router = useRouter();

  // Funcionários
  const [usuarios, setUsuarios] = useState<MemberItem[]>([]);

  // Opções dos filtros
  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

  // Carregamento
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingFilters, setIsLoadingFilters] = useState(true);

  // Pesquisa e filtros
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  // Seleção de funcionários
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);

  // Cadastro
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const filtersRef = useRef<HTMLDivElement>(null);

  // ==========================================
  // RECUPERAR DRAFT
  // ==========================================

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

  // ==========================================
  // SALVAR SELEÇÃO NO DRAFT
  // ==========================================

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

  // ==========================================
  // CARREGAR FUNCIONÁRIOS DA API
  // ==========================================

  useEffect(() => {
    async function fetchMembers() {
      try {
        setIsLoading(true);

        const response = await UsuarioService.ListarUsuariosProjeto({
          nome: "",
          nomeGithub: "",
          cargo: "",
        });

        console.log("Resposta da API de usuários:", response);

        // Aceita retorno direto ou envelopado em data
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

            const nomeUsuario =
              item.nomeUsuario ?? item.nome ?? "Sem nome";

            const aptoEnsinar = normalizeBoolean(
              item.aptoEnsinar ?? item.aptoAEnsinar
            );

            const imagem = obterImagem(
              item.fotoPerfil ?? item.imagem
            );

            return {
              ...item,

              // Identificação
              usuarioId: String(
                item.usuarioId ?? item.id ?? ""
              ),

              id: String(
                item.usuarioId ?? item.id ?? ""
              ),

              nomeUsuario,
              name: nomeUsuario,

              // Cargo e atuação
              cargo: nomeCargo,
              atuacao: nomeAtuacao,

              // GitHub
              github: item.nomeGithub ?? "",
              nomeGithub: item.nomeGithub ?? "",

              // Imagem
              imagem,
              fotoPerfil: imagem,
              avatarUrl: imagem,

              // Aptidão
              canTeach: aptoEnsinar,
              train: aptoEnsinar ? "Sim" : "Não",
            };
          }
        );

        setUsuarios(formattedMembers);

      } catch (error) {
        console.error(
          "Erro ao carregar funcionários:",
          error
        );

        setSubmitError(
          "Não foi possível carregar os funcionários."
        );

      } finally {
        setIsLoading(false);
      }
    }

    fetchMembers();
  }, []);

  // ==========================================
  // CARREGAR CARGOS E ATUAÇÕES
  // ==========================================

  useEffect(() => {
    async function fetchFilters() {
      try {
        setIsLoadingFilters(true);

        const [listaCargos, listaAtuacoes] = await Promise.all([
          cargoService.ListarCargo(),
          atuacaoService.ListarAtuacao(),
        ]);

        console.log("Cargos recebidos:", listaCargos);
        console.log("Atuações recebidas:", listaAtuacoes);

        setCargos(listaCargos);
        setAtuacoes(listaAtuacoes);

      } catch (error) {
        console.error(
          "Erro ao carregar cargos e atuações:",
          error
        );

      } finally {
        setIsLoadingFilters(false);
      }
    }

    fetchFilters();
  }, []);

  // ==========================================
  // CONTAGEM DOS FILTROS
  // ==========================================

  const activeFiltersCount = Object.values(filters).filter(
    Boolean
  ).length;

  // ==========================================
  // ALTERAR FILTROS
  // ==========================================

  const handleFilterChange = (
    key: FilterKey,
    value: string
  ) => {
    const normalizedValue = value === "nenhum" ? "" : value;

    setFilters((prev) => ({
      ...prev,
      [key]: normalizedValue,
    }));
  };

  // ==========================================
  // LIMPAR FILTROS
  // ==========================================

  const handleClearFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  // ==========================================
  // SELECIONAR / DESMARCAR FUNCIONÁRIO
  // ==========================================

  const handleToggleMember = (memberId: string) => {
    setSelectedMemberIds((prev) => {
      const updated = prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId];

      persistirEtapa3(updated);

      return updated;
    });
  };

  // ==========================================
  // FILTRAR FUNCIONÁRIOS
  // ==========================================

  const filteredMembers = useMemo(() => {
    const normalizedSearch = normalizeText(searchQuery);

    return usuarios.filter((usuario) => {

      // Pesquisa geral
      if (normalizedSearch) {
        const matchesName = normalizeText(
          usuario.nomeUsuario
        ).includes(normalizedSearch);

        const matchesGithub = normalizeText(
          usuario.github
        ).includes(normalizedSearch);

        const matchesCargo = normalizeText(
          usuario.cargo
        ).includes(normalizedSearch);

        const matchesAtuacao = normalizeText(
          usuario.atuacao
        ).includes(normalizedSearch);

        if (
          !matchesName &&
          !matchesGithub &&
          !matchesCargo &&
          !matchesAtuacao
        ) {
          return false;
        }
      }

      // Filtro de atuação
      if (filters.affinity) {
        const normalizedAffinity = normalizeText(
          usuario.atuacao
        );

        if (normalizedAffinity !== filters.affinity) {
          return false;
        }
      }

      // Filtro de cargo
      if (filters.role) {
        const normalizedRole = normalizeText(
          usuario.cargo
        );

        if (normalizedRole !== filters.role) {
          return false;
        }
      }

      // Filtro de aptidão para ensinar
      if (filters.canTeach) {
        const isMentor = Boolean(usuario.canTeach);

        if (
          filters.canTeach === "sim" &&
          !isMentor
        ) {
          return false;
        }

        if (
          filters.canTeach === "nao" &&
          isMentor
        ) {
          return false;
        }
      }

      return true;
    });

  }, [searchQuery, filters, usuarios]);

  // ==========================================
  // FUNCIONÁRIOS PARA A LISTAGEM
  // ==========================================

  const membersForList = useMemo(
    () =>
      filteredMembers.map((member) => ({
        ...member,
        train: member.train ?? (
          member.canTeach ? "Sim" : "Não"
        ),
      })),
    [filteredMembers]
  );

  // ==========================================
  // FECHAR FILTROS AO CLICAR FORA
  // ==========================================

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

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // ==========================================
  // VOLTAR PARA ETAPA 2
  // ==========================================

  const handleVoltarParaEtapa2 = () => {
    persistirEtapa3(selectedMemberIds);

    router.push("/NovoProjeto/SegundaEtapa");
  };

  // ==========================================
  // CADASTRAR PROJETO
  // ==========================================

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

      console.log(
        "Dados preparados para cadastro:",
        payloadFinal
      );

      // TODO:
      // 1. Chamar o POST de criação do projeto.
      // 2. Obter o ID do projeto criado.
      // 3. Chamar POST /api/SonarQube/projetos/local.
      // 4. Vincular o projeto ao SonarQube.

      // Remover esta limpeza quando a integração do POST for implementada.
      // Atualmente o cadastro ainda não está sendo enviado à API.

      void limparDraftNovoProjeto;

      // Não limpar o draft nem redirecionar antes de
      // implementar e confirmar o cadastro pela API.

    } catch (error) {
      console.error("Erro ao cadastrar projeto:", error);

      setSubmitError(
        "Não foi possível concluir o cadastro. Verifique os dados ou tente novamente."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  // ==========================================
  // TELA
  // ==========================================

  return (
    <>
      {/* Cabeçalho */}

      <header className="header-form">
        <h1>Cadastro de Projeto — Equipe e Finalização</h1>
      </header>

      {/* Pesquisa e filtros */}

      <div className="projetos-controls">

        {/* Pesquisa */}

        <div className="campo-form header-search">
          <img
            src="/icon/IPesquisa.svg"
            alt=""
            className="input-icon"
          />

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

        {/* Menu de filtros */}

        <div
          ref={filtersRef}
          className="filter-wrapper"
        >
          <button
            type="button"
            className="filter-toggle-btn"
            onClick={() =>
              setIsFiltersOpen((prev) => !prev)
            }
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
              <span className="filter-badge">
                {activeFiltersCount}
              </span>
            )}

            <img
              src="/icon/IDown.svg"
              alt=""
              className={`button-icon filter-chevron ${
                isFiltersOpen ? "open" : ""
              }`}
            />
          </button>

          {/* Conteúdo do menu */}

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

              {/* FILTRO DE ATUAÇÃO */}

              <div className="campo-select">
                <select
                  className="select"
                  value={filters.affinity}
                  onChange={(e) =>
                    handleFilterChange(
                      "affinity",
                      e.target.value
                    )
                  }
                  disabled={isLoadingFilters}
                >
                  <option value="" disabled hidden>
                    {isLoadingFilters
                      ? "Carregando atuações..."
                      : "Atuação"}
                  </option>

                  <option value="nenhum">
                    Nenhum
                  </option>

                  {atuacoes.map((item) => (
                    <option
                      key={item.atuacaoId}
                      value={normalizeText(item.nomeAtuacao)}
                    >
                      {item.nomeAtuacao}
                    </option>
                  ))}
                </select>

                <img
                  src="/icon/IDown.svg"
                  alt=""
                  className="button-icon"
                />
              </div>

              {/* FILTRO DE CARGO */}

              <div className="campo-select">
                <select
                  className="select"
                  value={filters.role}
                  onChange={(e) =>
                    handleFilterChange(
                      "role",
                      e.target.value
                    )
                  }
                  disabled={isLoadingFilters}
                >
                  <option value="" disabled hidden>
                    {isLoadingFilters
                      ? "Carregando cargos..."
                      : "Cargo"}
                  </option>

                  <option value="nenhum">
                    Nenhum
                  </option>

                  {cargos.map((item) => (
                    <option
                      key={item.cargoId}
                      value={normalizeText(item.nomeCargo)}
                    >
                      {item.nomeCargo}
                    </option>
                  ))}
                </select>

                <img
                  src="/icon/IDown.svg"
                  alt=""
                  className="button-icon"
                />
              </div>

              {/* FILTRO DE APTIDÃO PARA ENSINAR */}

              <div className="campo-select">
                <select
                  className="select"
                  value={filters.canTeach}
                  onChange={(e) =>
                    handleFilterChange(
                      "canTeach",
                      e.target.value
                    )
                  }
                >
                  <option value="" disabled hidden>
                    Apto a Ensinar
                  </option>

                  <option value="nenhum">
                    Nenhum
                  </option>

                  <option value="sim">
                    Sim
                  </option>

                  <option value="nao">
                    Não
                  </option>
                </select>

                <img
                  src="/icon/IDown.svg"
                  alt=""
                  className="button-icon"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lista de funcionários */}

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
        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
            }}
          >
            <p>Carregando funcionários...</p>
          </div>
        ) : (
          <ListaF
            members={membersForList}
            selectedMemberIds={selectedMemberIds}
            onToggleMember={handleToggleMember}
          />
        )}
      </section>

      {/* Erro */}

      {submitError && (
        <p
          role="alert"
          style={{
            color: "#f87171",
            fontSize: "0.875rem",
            marginTop: "0.5rem",
          }}
        >
          {submitError}
        </p>
      )}

      {/* Rodapé */}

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
