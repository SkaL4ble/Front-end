"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Activity,
  Briefcase,
  Bug,
  Calendar,
  Check,
  Code2,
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

import { Usuario } from "@/src/@types/usuario";
import { Metricas } from "@/src/@types/metricas";
import { cargo } from "@/src/@types/cargo";
import { atuacao } from "@/src/@types/atuacao";
import { usuarioEhTechLead } from "@/src/utils/auth";

import { useParams } from "next/navigation";

import { UsuarioService } from "@/src/services/api/UsuarioService";
import { MetricasService } from "@/src/services/api/metricasService";
import { cargoService } from "@/src/services/api/cargoService";
import { AtuacaoService } from "@/src/services/api/atuacaoService";

type PeriodoKey = "30d" | "90d" | "12m";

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

interface IssueFuncionarioSonarPlaceholder {
  id: string;
  severidade: string;
  tipo: string;
  mensagem: string;
  origem: string;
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
      emailGithub: usuario.emailsGit?.join(", ") ?? "",
      nomeGithub: "",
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

const PERIODOS: { value: PeriodoKey; label: string }[] = [
  { value: "30d", label: "Últimos 30 dias" },
  { value: "90d", label: "Últimos 90 dias" },
  { value: "12m", label: "Últimos 12 meses" },
];

// TODO: Substituir por dados vindos da integração com o SonarQube para o funcionário
const SONARQUBE_ISSUES_FUNCIONARIO_PLACEHOLDER: IssueFuncionarioSonarPlaceholder[] =
  [
    {
      id: "SQ-FUNC-1",
      severidade: "Major",
      tipo: "Code Smell",
      mensagem:
        "Placeholder de issue do SonarQube vinculada ao autor — integração será conectada futuramente.",
      origem: "Repositorio/src/exemplo/servico.ts",
    },
    {
      id: "SQ-FUNC-2",
      severidade: "Minor",
      tipo: "Maintainability",
      mensagem:
        "Exemplo de issue individual do funcionário aguardando sincronização com o SonarQube.",
      origem: "Repositorio/src/exemplo/modulo.py",
    },
  ];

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

  const [periodoSelecionado, setPeriodoSelecionado] =
    useState<PeriodoKey>("30d");

  const [isPeriodoOpen, setIsPeriodoOpen] = useState(false);
  const [isEditarOpen, setIsEditarOpen] = useState(false);
  const [editando, setEditando] = useState(false);
  const [modalIssuesAberto, setModalIssuesAberto] = useState(false);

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

  const periodoRef = useRef<HTMLDivElement | null>(null);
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

      if (periodoRef.current && !periodoRef.current.contains(target)) {
        setIsPeriodoOpen(false);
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

  const metricasDesempenho: MetricaDesempenho[] = metricas
    ? [
        {
          nome: "Qualidade",
          valor: normalizarNota(metricas.qualidadeSonar),
          cor: "var(--roxo-claro1)",
        },
        {
          nome: "Quantidade",
          valor: normalizarNota(metricas.notaQuantidade),
          cor: "var(--verde)",
        },
        {
          nome: "Velocidade",
          valor: normalizarNota(metricas.notaVelocidade),
          cor: "var(--roxo-escuro2)",
        },
      ]
    : [];

  const periodoMetricas = formatarPeriodoMetricas(
    metricas?.periodoInicio,
    metricas?.periodoFim
  );

  const activePeriodoCount = periodoSelecionado !== "30d" ? 1 : 0;
  const activeEditarCount = editando ? 1 : 0;
  const periodoAtualLabel =
    PERIODOS.find((p) => p.value === periodoSelecionado)?.label ??
    "Últimos 30 dias";

  const resumoAptidao = {
    destaque: infoGeral.especialidade
      ? `Atuação em ${infoGeral.especialidade}`
      : "Resumo de aptidão em consolidação",
    pontosFortes: metricasDesempenho.map(
      (m) => `${m.nome}: ${m.valor}%`
    ),
    observacao: "Indicadores consolidados no período selecionado",
  };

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
    {
      id: "aptidao",
      rotulo: "Aptidão",
      valor: infoGeral.aptidao,
      icone: Code2,
    },
  ];

  if (carregando) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <div className="py-4" role="status" aria-live="polite">
          <p className="api-status-text api-status-loading api-status-dots">
            Carregando funcionário
          </p>
        </div>
      </section>
    );
  }

  if (erro) {
    return (
      <section className={`flex-1 panel-enter ${estilos.conteudoPagina}`}>
        <header className="header-projetos">
          <h1>Detalhes do Funcionário</h1>
        </header>
        <div className="py-4" role="alert">
          <p className="api-status-text">{erro}</p>
        </div>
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
        {ehTechLead && (
          <div
            ref={editarRef}
            className={`${estilos.filterWrapper} filter-wrapper`}
          >
            <button
              type="button"
              className={`${estilos.filterToggleBtn} filter-toggle-btn`}
              onClick={() => setIsEditarOpen((prev) => !prev)}
              aria-expanded={isEditarOpen}
              aria-controls="menu-editar-funcionario"
            >
              <Pencil size={18} strokeWidth={2.2} aria-hidden="true" />

              <span>Editar</span>

              {activeEditarCount > 0 && (
                <span className={`${estilos.filterBadge} filter-badge`}>
                  Editando
                </span>
              )}

              <img
                src="/icon/IDown.svg"
                alt=""
                className={`${estilos.buttonIcon} ${estilos.filterChevron} button-icon filter-chevron ${
                  isEditarOpen ? `${estilos.open} open` : ""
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
                  <span>Habilitar edição dos campos</span>
                </button>

                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleSalvarEdicao}
                  disabled={!editando || salvandoEdicao}
                >
                  <span>
                    {salvandoEdicao ? "Salvando..." : "Salvar alterações"}
                  </span>
                </button>

                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleCancelarEdicao}
                  disabled={!editando || salvandoEdicao}
                >
                  <span>Restaurar valores originais</span>
                </button>
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          className={estilos.botaoAcaoPrincipal}
          onClick={() => {}}
        >
          <Route size={20} strokeWidth={2.2} aria-hidden="true" />
          <span>Trilha de Aptidão</span>
        </button>

        <button
          type="button"
          className={estilos.botaoAcaoPrincipal}
          onClick={() => setModalIssuesAberto(true)}
        >
          <Bug size={20} strokeWidth={2.2} aria-hidden="true" />
          <span>Exibir Issues</span>
        </button>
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
                      <input
                        type="date"
                        value={formEdicao.dataAdmissao}
                        onChange={(event) =>
                          setFormEdicao((prev) => ({
                            ...prev,
                            dataAdmissao: event.target.value,
                          }))
                        }
                        className={estilos.inputEdicao}
                        aria-label="Data de admissão do funcionário"
                      />
                    </div>
                  </div>

                  <div className={estilos.infoBlock}>
                    <span className={estilos.itemLabel}>Aptidão</span>
                    <div className={estilos.infoItem}>
                      <Code2
                        className={estilos.infoIcon}
                        size={20}
                        strokeWidth={2.2}
                      />
                      <span className={estilos.valorCampo}>
                        {infoGeral.aptidao || ""}
                      </span>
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
        <section className={`container-25op ${estilos.desempenhoContainer}`}>
          <div className={estilos.sectionHeaderComAcao}>
            <div className={estilos.sectionHeaderTitulo}>
              <Activity
                size={24}
                strokeWidth={2.2}
                className={estilos.sectionIcon}
              />
              <h2>Gráfico de Desempenho</h2>
            </div>

            <div
              ref={periodoRef}
              className={`${estilos.filterWrapper} filter-wrapper`}
            >
              <button
                type="button"
                className={`${estilos.botaoAcaoPrincipal} ${estilos.botaoCompacto}`}
                onClick={() => setIsPeriodoOpen((prev) => !prev)}
                aria-expanded={isPeriodoOpen}
                aria-controls="menu-periodo-funcionario"
              >
                <svg
                  width="18"
                  height="18"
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

                <span>Período</span>

                {activePeriodoCount > 0 && (
                  <span className={estilos.filterBadge}>
                    {periodoSelecionado}
                  </span>
                )}

                <img
                  src="/icon/IDown.svg"
                  alt=""
                  className={`${estilos.filterChevron} ${
                    isPeriodoOpen ? estilos.open : ""
                  }`}
                />
              </button>

              {isPeriodoOpen && (
                <div
                  id="menu-periodo-funcionario"
                  className={estilos.dropdownMenu}
                >
                  {PERIODOS.map((opcao) => {
                    const selecionado =
                      opcao.value === periodoSelecionado;

                    return (
                      <button
                        key={opcao.value}
                        type="button"
                        className={`${estilos.dropdownItem} ${
                          selecionado ? estilos.dropdownItemAtivo : ""
                        }`}
                        onClick={() => {
                          setPeriodoSelecionado(opcao.value);
                          setIsPeriodoOpen(false);
                        }}
                      >
                        <span>{opcao.label}</span>

                        {selecionado && <Check size={15} />}
                      </button>
                    );
                  })}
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

          <section
            className={`${estilos.card} ${estilos.cardResumoAptidao}`}
          >
            <h2 className={estilos.subtituloCard}>
              Resumo de Aptidão
            </h2>

            <div
              className={`${estilos.areaInterna} ${estilos.resumoAptidaoBox}`}
            >
              <p className={estilos.resumoDestaque}>
                {resumoAptidao.destaque}
              </p>

              <ul className={estilos.listaAptidao}>
                {resumoAptidao.pontosFortes.map((ponto) => (
                  <li key={ponto}>{ponto}</li>
                ))}
              </ul>

              <p className={estilos.resumoRodape}>
                {resumoAptidao.observacao} ({periodoAtualLabel})
              </p>
            </div>
          </section>
        </section>
      </div>

      {modalIssuesAberto && (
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
              <div className={estilos.sonarPlaceholderBanner}>
                <ShieldAlert
                  size={22}
                  strokeWidth={2.2}
                  className={estilos.infoIcon}
                />
                <span>
                  Integração com o SonarQube pendente — exibindo estrutura
                  placeholder para {nomeExibicao}.
                </span>
              </div>

              <div className={estilos.sonarResumoGrid}>
                <div className={estilos.sonarResumoCard}>
                  <span className={estilos.itemLabel}>Bugs</span>
                  <span className={estilos.sonarResumoValor}>--</span>
                </div>

                <div className={estilos.sonarResumoCard}>
                  <span className={estilos.itemLabel}>Vulnerabilidades</span>
                  <span className={estilos.sonarResumoValor}>--</span>
                </div>

                <div className={estilos.sonarResumoCard}>
                  <span className={estilos.itemLabel}>Code Smells</span>
                  <span className={estilos.sonarResumoValor}>--</span>
                </div>
              </div>

              <div className={estilos.issuesLista}>
                {SONARQUBE_ISSUES_FUNCIONARIO_PLACEHOLDER.map((issue) => (
                  <div key={issue.id} className={estilos.sonarIssueCard}>
                    <div className={estilos.sonarIssueTop}>
                      <span className={estilos.issueTitulo}>
                        {issue.mensagem}
                      </span>
                      <span className={estilos.sonarBadge}>
                        {issue.severidade} • {issue.tipo}
                      </span>
                    </div>
                    <span className={estilos.sonarSubinfo}>
                      Origem: {issue.origem}
                    </span>
                  </div>
                ))}
              </div>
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
        </div>
      )}
    </section>
  );
}