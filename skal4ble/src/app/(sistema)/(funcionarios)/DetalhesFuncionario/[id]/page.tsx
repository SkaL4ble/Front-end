"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  Activity,
  Briefcase,
  Bug,
  Calendar,
  ChevronDown,
  Code2,
  HelpCircle,
  Layers,
  Mail,
  Pencil,
  Route,
  ShieldAlert,
  User,
  X,
} from "lucide-react";

import estilos from "./detalhes-funcionarios.module.css";
import { InitialsAvatar } from "@/src/components/ui/avatar/InitialsAvatar";
import { CustomDatePicker } from "@/src/components/ui/date/CustomDatePicker";

import { Usuario } from "@/src/@types/usuario";
import { Metricas } from "@/src/@types/metricas";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";
import { usuarioEhTechLead } from "@/src/utils/auth";

import { useParams } from "next/navigation";

import { UsuarioService } from "@/src/services/UsuarioService";
import { MetricasService } from "@/src/services/metricasService";
import { cargoService } from "@/src/services/cargoService";
import { AtuacaoService } from "@/src/services/atuacaoService";
import { sonarQubeFrontService } from "@/src/services/sonarQubeService";
import { IssueSonar } from "@/src/@types/sonarqube";
import { ApiStatusState } from "@/src/components/ui/api-status/ApiStatusState";

const AJUDA_METRICAS = [
  {
    nome: "Qualidade",
    descricao:
      "Consistência das entregas, considerando as issues apontadas pelo SonarQube e o retrabalho gerado.",
  },
  {
    nome: "Quantidade",
    descricao:
      "Volume de tickets concluídos no período avaliado em relação ao esperado para o seu nível.",
  },
  {
    nome: "Velocidade",
    descricao:
      "Rapidez na conclusão dos tickets, comparando o tempo de entrega com os prazos combinados.",
  },
];

interface MetricaDesempenho {
  nome: string;
  valor: number;
  cor: string;
}

interface PerfilInfo {
  nome: string;
  emailGithub: string;
  nomeGithub: string;
  email: string;
}

interface InfoGeral {
  cargo: string;
  especialidade: string;
  tempoEmpresa: string;
  aptidao: string;
}

function formatarTempoEmpresa(dataAdmissao?: string): string {
  if (!dataAdmissao) return "";

  const data = new Date(dataAdmissao);

  if (isNaN(data.getTime())) return "";

  return `Na L4 desde ${data.toLocaleDateString("pt-BR")}`;
}

function normalizarNota(valor?: number | null): number {
  if (valor == null || isNaN(valor)) return 0;

  return Math.min(100, Math.max(0, Math.round(valor)));
}

function formatarPeriodoMetricas(
  inicio?: Date | string,
  fim?: Date | string
): string {
  if (!inicio || !fim) return "";

  const i = new Date(inicio);
  const f = new Date(fim);

  if (isNaN(i.getTime()) || isNaN(f.getTime())) return "";

  return `${i.toLocaleDateString("pt-BR")} a ${f.toLocaleDateString("pt-BR")}`;
}

function paraInputDate(valor?: string | null): string {
  if (!valor) return "";

  if (/^\d{4}-\d{2}-\d{2}/.test(valor)) return valor.slice(0, 10);

  const [dia, mes, ano] = valor.split("/");
  return dia && mes && ano ? `${ano}-${mes}-${dia}` : "";
}

interface FormEdicao {
  nome: string;
  email: string;
  cargoId: string;
  atuacaoId: string;
  dataAdmissao: string;
}

function usuarioParaInfo(
  usuario: Usuario,
  nomeCargo?: string | null,
  nomeAtuacao?: string | null
): {
  perfil: PerfilInfo;
  infoGeral: InfoGeral;
} {
  return {
    perfil: {
      nome: usuario.nomeUsuario ?? "",
      emailGithub: usuario.emailGitPrincipal ?? "",
      nomeGithub: usuario.nomeGit ?? "",
      email: usuario.emailPessoal ?? "",
    },

    infoGeral: {
      cargo: nomeCargo ?? usuario.cargo ?? "",
      especialidade: nomeAtuacao ?? usuario.atuacao ?? "",
      tempoEmpresa: formatarTempoEmpresa(usuario.dataAdmissao),
      aptidao: "",
    },
  };
}

export default function DetalhesFuncionariosPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [usuario, setUsuario] = useState<Usuario>();
  const [metricas, setMetricas] = useState<Metricas | null>(null);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const [perfilInfo, setPerfilInfo] = useState<PerfilInfo>({
    nome: "",
    emailGithub: "",
    nomeGithub: "",
    email: "",
  });

  const [infoGeral, setInfoGeral] = useState<InfoGeral>({
    cargo: "",
    especialidade: "",
    tempoEmpresa: "",
    aptidao: "",
  });

  const [isAjudaMetricasOpen, setIsAjudaMetricasOpen] = useState(false);
  const [isEditarOpen, setIsEditarOpen] = useState(false);
  const [editando, setEditando] = useState(false);
  const [modalIssuesAberto, setModalIssuesAberto] = useState(false);
  const [issuesSonar, setIssuesSonar] = useState<IssueSonar[]>([]);
  const [carregandoIssues, setCarregandoIssues] = useState(false);
  const [erroIssues, setErroIssues] = useState<string | null>(null);

  const [ehTechLead, setEhTechLead] = useState(false);
  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);
  const [formEdicao, setFormEdicao] = useState<FormEdicao>({
    nome: "",
    email: "",
    cargoId: "",
    atuacaoId: "",
    dataAdmissao: "",
  });
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);
  const [feedbackEdicao, setFeedbackEdicao] = useState<{
    tipo: "sucesso" | "erro";
    texto: string;
  } | null>(null);

  const ajudaMetricasRef = useRef<HTMLDivElement | null>(null);
  const editarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setEhTechLead(usuarioEhTechLead());
  }, []);

  useEffect(() => {
    if (!id) {
      setErro("ID do funcionário não informado na URL.");
      setCarregando(false);
      return;
    }

    let cancelado = false;

    async function carregar() {
      try {
        setCarregando(true);
        setErro(null);

        const [respUsuario, respMetricas] = await Promise.allSettled([
          UsuarioService.ObterUsuarioPorId(String(id)),
          MetricasService.ObterMetricaPorId(String(id)),
        ]);

        if (cancelado) return;

        if (respUsuario.status === "rejected") {
          throw respUsuario.reason;
        }

        const usuarioCarregado = respUsuario.value;

        const [respCargo, respAtuacao] = await Promise.allSettled([
          usuarioCarregado.cargoId
            ? cargoService.ObterCargoPorId(usuarioCarregado.cargoId)
            : Promise.resolve(null),

          usuarioCarregado.atuacaoId
            ? AtuacaoService.ObterAtuacaoPorId(usuarioCarregado.atuacaoId)
            : Promise.resolve(null),
        ]);

        if (cancelado) return;

        const cargoNome =
          respCargo.status === "fulfilled"
            ? respCargo.value?.nomeCargo ?? null
            : null;

        const atuacaoNome =
          respAtuacao.status === "fulfilled"
            ? respAtuacao.value?.nomeAtuacao ?? null
            : null;

        const { perfil, infoGeral: dadosGerais } = usuarioParaInfo(
          usuarioCarregado,
          cargoNome,
          atuacaoNome
        );

        setUsuario(usuarioCarregado);
        setPerfilInfo(perfil);
        setInfoGeral(dadosGerais);

        setMetricas(
          respMetricas.status === "fulfilled"
            ? respMetricas.value
            : null
        );
      } catch (error: unknown) {
        if (!cancelado) {
          const mensagem =
            error instanceof Error
              ? error.message
              : "Erro ao carregar funcionário.";

          setErro(mensagem);
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregar();

    return () => {
      cancelado = true;
    };
  }, [id]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        ajudaMetricasRef.current &&
        !ajudaMetricasRef.current.contains(target)
      ) {
        setIsAjudaMetricasOpen(false);
      }

      if (editarRef.current && !editarRef.current.contains(target)) {
        setIsEditarOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!modalIssuesAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalIssuesAberto(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalIssuesAberto]);

  useEffect(() => {
    if (!modalIssuesAberto || !id) return;

    let cancelado = false;

    async function carregarIssues() {
      try {
        setCarregandoIssues(true);
        setErroIssues(null);

        const lista = await sonarQubeFrontService.listarIssuesFuncionario(
          String(id)
        );

        if (!cancelado) {
          setIssuesSonar(Array.isArray(lista) ? lista : []);
        }
      } catch (error: unknown) {
        if (!cancelado) {
          setIssuesSonar([]);
          setErroIssues(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar as issues do SonarQube."
          );
        }
      } finally {
        if (!cancelado) {
          setCarregandoIssues(false);
        }
      }
    }

    carregarIssues();

    return () => {
      cancelado = true;
    };
  }, [modalIssuesAberto, id]);

  const handleAtivarEdicao = async () => {
    if (!usuario) return;

    setFeedbackEdicao(null);
    setFormEdicao({
      nome: usuario.nomeUsuario ?? "",
      email: usuario.emailPessoal ?? "",
      cargoId: usuario.cargoId ? String(usuario.cargoId) : "",
      atuacaoId: usuario.atuacaoId ? String(usuario.atuacaoId) : "",
      dataAdmissao: paraInputDate(usuario.dataAdmissao),
    });
    setEditando(true);
    setIsEditarOpen(false);

    if (cargos.length === 0 || atuacoes.length === 0) {
      try {
        const [listaCargos, listaAtuacoes] = await Promise.all([
          cargoService.ListarCargo(),
          AtuacaoService.ListarAtuacao(),
        ]);

        setCargos(listaCargos);
        setAtuacoes(listaAtuacoes);
      } catch {
        setFeedbackEdicao({
          tipo: "erro",
          texto: "Não foi possível carregar os cargos e as atuações.",
        });
      }
    }
  };

  const handleSalvarEdicao = async () => {
    if (!usuario || salvandoEdicao) return;

    const nome = formEdicao.nome.trim();
    const email = formEdicao.email.trim();
    const cargoId = Number(formEdicao.cargoId);
    const atuacaoId = Number(formEdicao.atuacaoId);

    if (!nome || !email) {
      setFeedbackEdicao({
        tipo: "erro",
        texto: "Preencha o nome e o e-mail pessoal.",
      });
      return;
    }

    if (!cargoId || !atuacaoId) {
      setFeedbackEdicao({
        tipo: "erro",
        texto: "Selecione o cargo e a atuação.",
      });
      return;
    }

    setSalvandoEdicao(true);
    setFeedbackEdicao(null);

    const dataAdmissao = formEdicao.dataAdmissao
      ? `${formEdicao.dataAdmissao}T00:00:00`
      : null;

    try {
      await UsuarioService.AtualizarUsuario(String(id), {
        nomeUsuario: nome,
        emailPessoal: email,
        dataAdmissao,
        cargoId,
        atuacaoId,
      });

      const atualizado: Usuario = {
        ...usuario,
        nomeUsuario: nome,
        emailPessoal: email,
        cargoId,
        atuacaoId,
        dataAdmissao: dataAdmissao ?? "",
      };

      const cargoNome =
        cargos.find((item) => item.cargoId === cargoId)?.nomeCargo ??
        usuario.cargo;

      const atuacaoNome =
        atuacoes.find((item) => item.atuacaoId === atuacaoId)?.nomeAtuacao ??
        usuario.atuacao;

      const { perfil, infoGeral: dadosGerais } = usuarioParaInfo(
        atualizado,
        cargoNome,
        atuacaoNome
      );

      setUsuario(atualizado);
      setPerfilInfo(perfil);
      setInfoGeral(dadosGerais);
      setEditando(false);
      setIsEditarOpen(false);
      setFeedbackEdicao({
        tipo: "sucesso",
        texto: "Dados do funcionário atualizados com sucesso.",
      });
    } catch (error: unknown) {
      setFeedbackEdicao({
        tipo: "erro",
        texto:
          error instanceof Error
            ? error.message
            : "Não foi possível atualizar o funcionário.",
      });
    } finally {
      setSalvandoEdicao(false);
    }
  };

  const handleCancelarEdicao = () => {
    if (usuario) {
      const { perfil, infoGeral: dadosGerais } = usuarioParaInfo(
        usuario,
        infoGeral.cargo,
        infoGeral.especialidade
      );
      setPerfilInfo(perfil);
      setInfoGeral(dadosGerais);
    }
    setEditando(false);
    setIsEditarOpen(false);
    setFeedbackEdicao(null);
  };

  const notasExibidas = metricas
    ? {
        qualidade: normalizarNota(metricas.qualidadeSonar),
        quantidade: normalizarNota(metricas.notaQuantidade),
        velocidade: normalizarNota(metricas.notaVelocidade),
      }
    : null;

  const resumoIssues = useMemo(() => {
    const contar = (tipo: string) =>
      issuesSonar.filter(
        (issue) => (issue.tipo ?? "").toUpperCase() === tipo
      ).length;

    return {
      bugs: contar("BUG"),
      vulnerabilidades: contar("VULNERABILITY"),
      codeSmells: contar("CODE_SMELL"),
      total: issuesSonar.length,
    };
  }, [issuesSonar]);

  const metricasDesempenho: MetricaDesempenho[] = notasExibidas
    ? [
        {
          nome: "Qualidade",
          valor: notasExibidas.qualidade,
          cor: "var(--roxo-claro1)",
        },
        {
          nome: "Quantidade",
          valor: notasExibidas.quantidade,
          cor: "var(--verde)",
        },
        {
          nome: "Velocidade",
          valor: notasExibidas.velocidade,
          cor: "var(--roxo-escuro2)",
        },
      ]
    : [];

  const periodoMetricas = formatarPeriodoMetricas(
    metricas?.periodoInicio,
    metricas?.periodoFim
  );

  const activeEditarCount = editando ? 1 : 0;

  const camposPerfil = [
    {
      id: "email-github",
      rotulo: "Email do GitHub",
      valor: perfilInfo.emailGithub,
      icone: Mail,
    },
    {
      id: "nome-github",
      rotulo: "Nome do GitHub",
      valor: perfilInfo.nomeGithub,
      icone: Code2,
    },
    {
      id: "email",
      rotulo: "Email",
      valor: perfilInfo.email,
      icone: Mail,
    },
  ];

  const camposGerais = [
    {
      id: "cargo",
      rotulo: "Cargo",
      valor: infoGeral.cargo,
      icone: Briefcase,
    },
    {
      id: "especialidade",
      rotulo: "Especialidade",
      valor: infoGeral.especialidade,
      icone: Layers,
    },
    {
      id: "tempo-empresa",
      rotulo: "Tempo de Empresa",
      valor: infoGeral.tempoEmpresa,
      icone: Calendar,
    },
  ];

  if (carregando) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <ApiStatusState loading loadingText="Carregando funcionário" />
      </section>
    );
  }

  if (erro) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <ApiStatusState error={erro} />
      </section>
    );
  }

  if (!usuario) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <div className="py-4">
          <p className="api-status-text">Funcionário não encontrado.</p>
        </div>
      </section>
    );
  }

  const nomeExibicao = perfilInfo.nome || "Funcionário";

  return (
    <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
      <header className="header-projetos">
        <h1>
          {perfilInfo.nome
            ? `Detalhes de ${perfilInfo.nome}`
            : "Detalhes do Funcionário"}
        </h1>
      </header>

      <div className={`projetos-controls ${estilos.barraAcoesTopo}`}>
        <button
          type="button"
          className={estilos.botaoAcaoPrincipal}
          onClick={() => { window.location.href = `/TrilhaFuncionario?usuarioId=${usuario.usuarioId}`; }}
        >
          <Route size={20} strokeWidth={2.2} aria-hidden="true" />
          <span>Trilha de Aptidão</span>
        </button>

        {ehTechLead && (
          <button
            type="button"
            className={estilos.botaoAcaoPrincipal}
            onClick={() => setModalIssuesAberto(true)}
          >
            <Bug size={20} strokeWidth={2.2} aria-hidden="true" />
            <span>Exibir Issues</span>
          </button>
        )}

        {ehTechLead && (
          <div
            ref={editarRef}
            className={`${estilos.filterWrapper} filter-wrapper`}
          >
            <button
              type="button"
              className={`${estilos.botaoAcaoPrincipal} ${estilos.botaoDropdown}`}
              onClick={() => setIsEditarOpen((prev) => !prev)}
              aria-expanded={isEditarOpen}
              aria-controls="menu-editar-funcionario"
            >
              <Pencil size={20} strokeWidth={2.2} aria-hidden="true" />

              <span>Editar</span>

              {activeEditarCount > 0 && (
                <span className={`${estilos.filterBadge} filter-badge`}>
                  Editando
                </span>
              )}

              <ChevronDown
                size={18}
                strokeWidth={2.4}
                aria-hidden="true"
                className={`${estilos.chevronAcao} ${
                  isEditarOpen ? estilos.chevronAcaoAberta : ""
                }`}
              />
            </button>

            {isEditarOpen && (
              <div
                id="menu-editar-funcionario"
                className={`${estilos.dropdownMenu} ${estilos.dropdownMenuEsquerda}`}
              >
                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleAtivarEdicao}
                  disabled={editando || salvandoEdicao}
                >
                  <span>Habilitar Edição dos Campos</span>
                </button>

                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleSalvarEdicao}
                  disabled={!editando || salvandoEdicao}
                >
                  <span>
                    {salvandoEdicao ? "Salvando..." : "Salvar Alterações"}
                  </span>
                </button>

                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleCancelarEdicao}
                  disabled={!editando || salvandoEdicao}
                >
                  <span>Restaurar Valores Originais</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {feedbackEdicao && (
        <p
          role="alert"
          className={`${estilos.feedbackEdicao} ${
            feedbackEdicao.tipo === "sucesso"
              ? estilos.feedbackSucesso
              : estilos.feedbackErro
          }`}
        >
          {feedbackEdicao.texto}
        </p>
      )}

      {/* GRADE PRINCIPAL: ~65% Perfil e Informações Gerais | ~35% Gráfico de Desempenho */}
      <div className={estilos.gradePrincipal}>
        <div className={estilos.colunaEsquerda}>
          <section className={`${estilos.sectionCard} ${estilos.sectionCardFull}`}>
            <div className={estilos.sectionHeader}>
              <User
                size={24}
                strokeWidth={2.2}
                className={estilos.sectionIcon}
              />
              <h2>Perfil e Informações Gerais</h2>
            </div>

            <div className={estilos.topoPerfil}>
              <div className={estilos.fotoWrapper}>
                <InitialsAvatar
                  nome={
                    editando
                      ? formEdicao.nome || usuario.nomeUsuario
                      : usuario.nomeUsuario
                  }
                  seed={usuario.usuarioId || usuario.nomeUsuario}
                  tamanho={96}
                />
              </div>

              <div className={estilos.blocoNome}>
                <span className={estilos.itemLabel}>Nome</span>
                <div className={estilos.infoItem}>
                  {editando ? (
                    <input
                      type="text"
                      value={formEdicao.nome}
                      onChange={(event) =>
                        setFormEdicao((prev) => ({
                          ...prev,
                          nome: event.target.value,
                        }))
                      }
                      className={estilos.inputEdicao}
                      aria-label="Nome do funcionário"
                    />
                  ) : (
                    <span className={estilos.valorCampo}>
                      {perfilInfo.nome || "N/A"}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className={estilos.gridCampos}>
              {editando ? (
                <>
                  <div className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>Email do GitHub</span>
                    <div className={estilos.infoItem}>
                      <Mail
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <span className={estilos.valorCampo}>
                        {perfilInfo.emailGithub || ""}
                      </span>
                    </div>
                  </div>

                  <div className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>Nome do GitHub</span>
                    <div className={estilos.infoItem}>
                      <Code2
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <span className={estilos.valorCampo}>
                        {perfilInfo.nomeGithub || ""}
                      </span>
                    </div>
                  </div>

                  <div className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>Email</span>
                    <div className={estilos.infoItem}>
                      <Mail
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <input
                        type="email"
                        value={formEdicao.email}
                        onChange={(event) =>
                          setFormEdicao((prev) => ({
                            ...prev,
                            email: event.target.value,
                          }))
                        }
                        className={estilos.inputEdicao}
                        aria-label="E-mail pessoal do funcionário"
                      />
                    </div>
                  </div>

                  <div className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>Cargo</span>
                    <div className={estilos.infoItem}>
                      <Briefcase
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <select
                        value={formEdicao.cargoId}
                        onChange={(event) =>
                          setFormEdicao((prev) => ({
                            ...prev,
                            cargoId: event.target.value,
                          }))
                        }
                        className={estilos.inputEdicao}
                        aria-label="Cargo do funcionário"
                      >
                        <option value="">Selecione</option>
                        {cargos.map((item) => (
                          <option key={item.cargoId} value={item.cargoId}>
                            {item.nomeCargo}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>Especialidade</span>
                    <div className={estilos.infoItem}>
                      <Layers
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <select
                        value={formEdicao.atuacaoId}
                        onChange={(event) =>
                          setFormEdicao((prev) => ({
                            ...prev,
                            atuacaoId: event.target.value,
                          }))
                        }
                        className={estilos.inputEdicao}
                        aria-label="Atuação do funcionário"
                      >
                        <option value="">Selecione</option>
                        {atuacoes.map((item) => (
                          <option key={item.atuacaoId} value={item.atuacaoId}>
                            {item.nomeAtuacao}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>Data de Admissão</span>
                    <div className={estilos.infoItem}>
                      <Calendar
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <div className={estilos.campoDataEdicao}>
                        <CustomDatePicker
                          value={formEdicao.dataAdmissao}
                          onChange={(valor) =>
                            setFormEdicao((prev) => ({
                              ...prev,
                              dataAdmissao: valor,
                            }))
                          }
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {camposPerfil.map((item) => {
                    const Icone = item.icone;

                    return (
                      <div key={item.id} className={estilos.infoBlock}>
                        <span className={estilos.itemLabel}>{item.rotulo}</span>
                        <div className={estilos.infoItem}>
                          <Icone
                            className={estilos.infoIcon}
                            size={20}
                            strokeWidth={2.2}
                          />
                          <span className={estilos.valorCampo}>
                            {item.valor || ""}
                          </span>
                        </div>
                      </div>
                    );
                  })}

                  {camposGerais.map((item) => {
                    const Icone = item.icone;

                    return (
                      <div key={item.id} className={estilos.infoBlock}>
                        <span className={estilos.itemLabel}>{item.rotulo}</span>
                        <div className={estilos.infoItem}>
                          <Icone
                            className={estilos.infoIcon}
                            size={20}
                            strokeWidth={2.2}
                          />
                          <span className={estilos.valorCampo}>
                            {item.valor || ""}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </section>
        </div>

        {/* COLUNA DIREITA: GRÁFICO DE DESEMPENHO + RESUMO DE APTIDÃO */}
        <section className={`${estilos.sectionCard} ${estilos.desempenhoContainer}`}>
          <div className={estilos.sectionHeaderComAcao}>
            <div className={estilos.sectionHeaderTitulo}>
              <Activity
                size={24}
                strokeWidth={2.2}
                className={estilos.sectionIcon}
              />
              <h2>Gráfico de Desempenho</h2>
            </div>

            <div ref={ajudaMetricasRef} className={estilos.ajudaMetricasWrapper}>
              <button
                type="button"
                className={estilos.ajudaMetricasBtn}
                onClick={() => setIsAjudaMetricasOpen((prev) => !prev)}
                aria-expanded={isAjudaMetricasOpen}
                aria-controls="ajuda-metricas-desempenho"
                aria-label="O que significa cada métrica?"
                title="O que significa cada métrica?"
              >
                <HelpCircle size={18} strokeWidth={2.4} aria-hidden="true" />
              </button>

              {isAjudaMetricasOpen && (
                <div
                  id="ajuda-metricas-desempenho"
                  className={estilos.ajudaMetricasPopover}
                  role="dialog"
                  aria-label="Explicação das métricas de desempenho"
                >
                  <h3>O que cada métrica significa</h3>

                  <ul>
                    {AJUDA_METRICAS.map((metrica) => (
                      <li key={metrica.nome}>
                        <strong>{metrica.nome}</strong>
                        <span>{metrica.descricao}</span>
                      </li>
                    ))}
                  </ul>

                  <p className={estilos.ajudaMetricasNota}>
                    As três notas variam de 0 a 100.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className={estilos.areaInterna}>
            {metricasDesempenho.length === 0 ? (
              <p className={estilos.textoVazio}>
                Sem métricas disponíveis para este funcionário.
              </p>
            ) : (
              <>
                <div className={estilos.palcoBarrasA}>
                  {metricasDesempenho.map((item) => (
                    <div
                      key={item.nome}
                      className={estilos.colunaBarraA}
                    >
                      <span className={estilos.valorBarra}>
                        {item.valor}%
                      </span>

                      <div className={estilos.trilhoBarraA}>
                        <div
                          className={estilos.preenchimentoBarra}
                          style={{
                            height: `${item.valor}%`,
                            background: item.cor,
                          }}
                        />
                      </div>

                      <span className={estilos.rotuloCurtoA}>
                        {item.nome}
                      </span>
                    </div>
                  ))}
                </div>

                <div className={estilos.legendaGradeA}>
                  {metricasDesempenho.map((item) => (
                    <div
                      key={item.nome}
                      className={estilos.itemLegenda}
                    >
                      <span
                        className={estilos.bolinhaCor}
                        style={{
                          backgroundColor: item.cor,
                        }}
                      />

                      <p>
                        {item.nome} ({item.valor}%)
                      </p>
                    </div>
                  ))}
                </div>

                {periodoMetricas && (
                  <small className={estilos.periodoInfo}>
                    Período das métricas: {periodoMetricas}
                  </small>
                )}
              </>
            )}
          </div>
        </section>
      </div>

      {modalIssuesAberto &&
        createPortal(
          <div
            className={estilos.modalBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-issues-funcionario-titulo"
            onClick={() => setModalIssuesAberto(false)}
          >
            <div
              className={estilos.modalCard}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={estilos.modalHeader}>
                <div className={estilos.modalTitleGroup}>
                  <Bug
                    size={22}
                    strokeWidth={2.2}
                    className={estilos.sectionIcon}
                  />
                  <h2 id="modal-issues-funcionario-titulo">
                    Issues do Funcionário (SonarQube)
                  </h2>
                </div>

                <button
                  type="button"
                  aria-label="Fechar modal de issues"
                  onClick={() => setModalIssuesAberto(false)}
                  className={estilos.modalCloseBtn}
                >
                  <X size={20} strokeWidth={2.2} />
                </button>
              </div>

              <div className={estilos.modalBody}>
                {carregandoIssues ? (
                  <ApiStatusState
                    loading
                    loadingText="Carregando issues do SonarQube"
                  />
                ) : erroIssues ? (
                  <div className={estilos.sonarPlaceholderBanner}>
                    <ShieldAlert
                      size={22}
                      strokeWidth={2.2}
                      className={estilos.infoIcon}
                    />
                    <span>{erroIssues}</span>
                  </div>
                ) : issuesSonar.length === 0 ? (
                  <div className={estilos.sonarPlaceholderBanner}>
                    <ShieldAlert
                      size={22}
                      strokeWidth={2.2}
                      className={estilos.infoIcon}
                    />
                    <span>
                      Nenhuma issue encontrada para {nomeExibicao}.
                    </span>
                  </div>
                ) : (
                  <>
                    <div className={estilos.sonarResumoGrid}>
                      <div className={estilos.sonarResumoCard}>
                        <span className={estilos.itemLabel}>Bugs</span>
                        <span className={estilos.sonarResumoValor}>
                          {resumoIssues.bugs}
                        </span>
                      </div>

                      <div className={estilos.sonarResumoCard}>
                        <span className={estilos.itemLabel}>
                          Vulnerabilidades
                        </span>
                        <span className={estilos.sonarResumoValor}>
                          {resumoIssues.vulnerabilidades}
                        </span>
                      </div>

                      <div className={estilos.sonarResumoCard}>
                        <span className={estilos.itemLabel}>Code Smells</span>
                        <span className={estilos.sonarResumoValor}>
                          {resumoIssues.codeSmells}
                        </span>
                      </div>

                      <div className={estilos.sonarResumoCard}>
                        <span className={estilos.itemLabel}>Total</span>
                        <span className={estilos.sonarResumoValor}>
                          {resumoIssues.total}
                        </span>
                      </div>
                    </div>

                    <div className={estilos.issuesLista}>
                      {issuesSonar.map((issue) => (
                        <div key={issue.chave} className={estilos.sonarIssueCard}>
                          <div className={estilos.sonarIssueTop}>
                            <span className={estilos.issueTitulo}>
                              {issue.mensagem}
                            </span>

                            <span className={estilos.sonarBadge}>
                              {issue.severidade ?? "—"} • {issue.tipo ?? "—"}
                            </span>
                          </div>

                          <span className={estilos.sonarSubinfo}>
                            {issue.componente
                              ? `Arquivo: ${issue.componente}${
                                  issue.linha ? `:${issue.linha}` : ""
                                }`
                              : "Arquivo não informado"}
                          </span>

                          {issue.regra && (
                            <span className={estilos.sonarSubinfo}>
                              Regra: {issue.regra}
                            </span>
                          )}

                          {issue.status && (
                            <span className={estilos.sonarSubinfo}>
                              Status: {issue.status}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className={estilos.modalFooter}>
                <button
                  type="button"
                  onClick={() => setModalIssuesAberto(false)}
                  className={estilos.modalOkBtn}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}