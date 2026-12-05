
"use client";

import { useState, useEffect, useMemo } from "react";

import { ListaF } from "@/src/components/ui/(listas)/lista-funcionarios/lista";

import { Usuario } from "@/src/@types/usuario";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";

import FilterMenu, {
    FilterField,
} from "@/src/components/ui/filter/FilterMenu";

import { cargoService } from "@/src/services/api/cargoService";
import { atuacaoService } from "@/src/services/api/atuacaoService";
import { UsuarioService } from "@/src/services/api/usuarioService";


// Extensão dos dados utilizados na listagem
type UsuarioItem = Usuario & {
    id?: string;
    name?: string;
    github?: string;
    role?: string;
    affinity?: string;
    avatarUrl?: string;
    canTeach?: boolean;
};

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

// Filtros iniciais
const INITIAL_FILTERS = {
    atuacao: "",
    cargo: "",
    canTeach: "",
};

export default function ListagemFuncionarios() {

    // Funcionários
    const [members, setMembers] = useState<UsuarioItem[]>([]);

    // Dados para os filtros
    const [cargos, setCargos] = useState<cargo[]>([]);
    const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

    // Carregamento
    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingFilters, setIsLoadingFilters] = useState(true);

    // Pesquisa e filtros
    const [searchQuery, setSearchQuery] = useState("");
    const [filters, setFilters] = useState(INITIAL_FILTERS);

    // Funcionário selecionado
    const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

    // ==========================================
    // CARREGAR FUNCIONÁRIOS
    // ==========================================

    useEffect(() => {
        let ativo = true;

        async function fetchMembers() {
            try {
                setIsLoading(true);

                const response = await UsuarioService.ListarUsuarios({
                    nome: "",
                    nomeGithub: "",
                    cargo: "",
                });

                console.log("Resposta da API de usuários:", response);

                const formattedMembers: UsuarioItem[] = response.map(
                    (item: any) => {

                        const nomeCargo =
                            typeof item.cargo === "string"
                                ? item.cargo
                                : item.cargo?.nomeCargo ?? "Não definido";

                        const nomeAtuacao =
                            typeof item.atuacao === "string"
                                ? item.atuacao
                                : item.atuacao?.nomeAtuacao ?? "Não definido";

                        const nomeUsuario =
                            item.nomeUsuario ?? item.nome ?? "Sem nome";

                        const aptoEnsinar = normalizeBoolean(
                            item.aptoEnsinar ?? item.aptoAEnsinar
                        );

                        return {
                            ...item,

                            usuarioId: String(
                                item.usuarioId ?? item.id ?? ""
                            ),

                            nomeUsuario,

                            cargo: nomeCargo,

                            atuacao: nomeAtuacao,

                            id: String(
                                item.id ?? item.usuarioId ?? ""
                            ),

                            name: nomeUsuario,

                            github: item.nomeGithub ?? "",

                            role: nomeCargo,

                            affinity: nomeAtuacao,

                            avatarUrl:
                                item.fotoPerfil ??
                                item.imagem ??
                                "/avatars/kayo.png",

                            canTeach: aptoEnsinar,
                        };
                    }
                );

                if (ativo) {
                    setMembers(formattedMembers);
                }

            } catch (error) {
                console.error(
                    "Erro ao carregar funcionários:",
                    error
                );
            } finally {
                if (ativo) {
                    setIsLoading(false);
                }
            }
        }

        fetchMembers();

        return () => {
            ativo = false;
        };
    }, []);

    // ==========================================
    // CARREGAR CARGOS E ATUAÇÕES
    // ==========================================

    useEffect(() => {
        let ativo = true;

        async function fetchFilters() {
            try {
                setIsLoadingFilters(true);

                const [listaCargos, listaAtuacoes] = await Promise.all([
                    cargoService.ListarCargo(),
                    atuacaoService.ListarAtuacao(),
                ]);

                console.log("Cargos recebidos:", listaCargos);
                console.log("Atuações recebidas:", listaAtuacoes);

                if (ativo) {
                    setCargos(listaCargos);
                    setAtuacoes(listaAtuacoes);
                }

            } catch (error) {
                console.error(
                    "Erro ao carregar cargos e atuações:",
                    error
                );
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

    // ==========================================
    // CAMPOS DINÂMICOS DO FILTERMENU
    // ==========================================

    const EMPLOYEE_FILTER_FIELDS: FilterField[] = useMemo(() => [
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
    ], [atuacoes, cargos]);

    // ==========================================
    // ALTERAR FILTROS
    // ==========================================

    const handleFilterChange = (key: string, value: string) => {
        setFilters((prev) => ({
            ...prev,
            [key]: value === "nenhum" ? "" : value,
        }));
    };

    // ==========================================
    // LIMPAR FILTROS
    // ==========================================

    const handleClearFilters = () => {
        setFilters(INITIAL_FILTERS);
    };

    // ==========================================
    // FILTRAR FUNCIONÁRIOS
    // ==========================================

    const filteredMembers = useMemo(() => {
        const normalizedSearch = normalizeText(searchQuery);

        return members.filter((member) => {

            // Pesquisa geral
            if (normalizedSearch) {

                const matchesName = normalizeText(
                    member.nomeUsuario
                ).includes(normalizedSearch);

                const matchesGithub = normalizeText(
                    member.github ?? ""
                ).includes(normalizedSearch);

                const matchesEmail = normalizeText(
                    member.emailPessoal ?? ""
                ).includes(normalizedSearch);

                const matchesCargo = normalizeText(
                    member.cargo ?? ""
                ).includes(normalizedSearch);

                const matchesAtuacao = normalizeText(
                    member.atuacao ?? ""
                ).includes(normalizedSearch);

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

            // Filtro de atuação
            if (filters.atuacao) {
                const normalizedAffinity = normalizeText(
                    member.atuacao
                );

                if (normalizedAffinity !== filters.atuacao) {
                    return false;
                }
            }

            // Filtro de cargo
            if (filters.cargo) {
                const normalizedRole = normalizeText(
                    member.cargo
                );

                if (normalizedRole !== filters.cargo) {
                    return false;
                }
            }

            // Filtro de aptidão para ensinar
            if (filters.canTeach) {
                const isMentor = Boolean(member.canTeach);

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

    }, [searchQuery, filters, members]);

    // ==========================================
    // SELECIONAR FUNCIONÁRIO
    // ==========================================

    const handleSelectMember = (member: Usuario) => {
        setSelectedMemberId((prev) =>
            prev === member.usuarioId
                ? null
                : member.usuarioId
        );
    };

    // ==========================================
    // TELA
    // ==========================================

    return (
        <>
            {/* Cabeçalho */}

            <header className="header-projetos">
                <h1>Lista de Funcionários</h1>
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
                        onChange={(e) =>
                            setSearchQuery(e.target.value)
                        }
                    />

                    <label
                        htmlFor="pesquisa"
                        className="label"
                    >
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

                {/* Filtros */}

                <FilterMenu
                    id="menu-filtros-funcionarios"
                    ariaLabel="Filtros de funcionários"
                    fields={EMPLOYEE_FILTER_FIELDS}
                    values={filters}
                    onChange={handleFilterChange}
                    onClear={handleClearFilters}
                />

            </div>

            {/* Lista e painel lateral */}

            <section
                className="row flex-1"
                style={{
                    minHeight: 0,
                    alignItems: "stretch",
                    gap: "2rem",
                }}
            >

                {/* Lista de funcionários */}

                <div
                    style={{
                        flex: 1,
                        minWidth: 0,
                        width: "100%",
                        height: "95%",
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
                            members={filteredMembers}
                            onSelectMember={handleSelectMember}
                            selectedMemberId={selectedMemberId}
                        />
                    )}

                </div>

                {/* Painel lateral */}

                <div style={{ height: "95%" }}>

                    <div
                        key="overview"
                        className="panel-enter"
                        style={{
                            height: "100%",
                        }}
                    >
                    </div>

                </div>

            </section>
        </>
    );
}
