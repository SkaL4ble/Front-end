
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Briefcase,
  Calendar,
  Check,
  Code2,
  Layers,
  Mail,
  Pencil,
  Route,
  X,
} from "lucide-react";

import {
  CustomPieChart,
  type PieDataItem,
} from "@/src/components/ui/(graficos)/pie/CustomPieChart";

import estilos from "./detalhes-funcionarios.module.css";

import { Usuario } from "@/src/@types/usuario";
import { Metricas } from "@/src/@types/metricas";

import { useParams } from "next/navigation";

import { UsuarioService } from "@/src/services/UsuarioService";
import { MetricasService } from "@/src/services/api/metricasService";
import { cargoService } from "@/src/services/cargoService";
import { AtuacaoService } from "@/src/services/api/atuacaoService";

type PeriodoKey = "30d" | "90d" | "12m";

interface MetricaDesempenho {
  nome: string;
  valor: number;
  cor: string;
}

interface PerfilForm {
  emailGithub: string;
  nomeGithub: string;
  email: string;
}

interface InfoGeralForm {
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

function usuarioParaForms(
  usuario: Usuario,
  nomeCargo?: string | null,
  nomeAtuacao?: string | null
): {
  nome: string;
  perfil: PerfilForm;
  infoGeral: InfoGeralForm;
} {
  return {
    nome: usuario.nomeUsuario ?? "",

    perfil: {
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

// Dados temporários: aguardando endpoint de ferramentas
const FERRAMENTAS_POR_PERIODO: Record<PeriodoKey, PieDataItem[]> = {
  "30d": [
    {
      id: "csharp",
      label: "C# (40%)",
      value: 40,
      color: "var(--roxo-escuro1)",
    },
    {
      id: "python",
      label: "Python (35%)",
      value: 35,
      color: "var(--roxo-claro1)",
    },
    {
      id: "javascript",
      label: "JavaScript (25%)",
      value: 25,
      color: "var(--verde)",
    },
  ],

  "90d": [
    {
      id: "csharp",
      label: "C# (45%)",
      value: 45,
      color: "var(--roxo-escuro1)",
    },
    {
      id: "python",
      label: "Python (30%)",
      value: 30,
      color: "var(--roxo-claro1)",
    },
    {
      id: "javascript",
      label: "JavaScript (25%)",
      value: 25,
      color: "var(--verde)",
    },
  ],

  "12m": [
    {
      id: "csharp",
      label: "C# (38%)",
      value: 38,
      color: "var(--roxo-escuro1)",
    },
    {
      id: "python",
      label: "Python (32%)",
      value: 32,
      color: "var(--roxo-claro1)",
    },
    {
      id: "javascript",
      label: "JavaScript (30%)",
      value: 30,
      color: "var(--verde)",
    },
  ],
};

export default function DetalhesFuncionariosPage() {
  const params = useParams<{ id: string }>();
  const id = params.id;

  const [usuario, setUsuario] = useState<Usuario>();
  const [metricas, setMetricas] = useState<Metricas | null>(null);

  const [nomeCargo, setNomeCargo] = useState<string | null>(null);
  const [nomeAtuacao, setNomeAtuacao] = useState<string | null>(null);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const [nomeFuncionario, setNomeFuncionario] = useState("");

  const [perfilForm, setPerfilForm] = useState<PerfilForm>({
    emailGithub: "",
    nomeGithub: "",
    email: "",
  });

  const [infoGeralForm, setInfoGeralForm] = useState<InfoGeralForm>({
    cargo: "",
    especialidade: "",
    tempoEmpresa: "",
    aptidao: "",
  });

  const [periodoSelecionado, setPeriodoSelecionado] =
    useState<PeriodoKey>("30d");

  const [isPeriodoOpen, setIsPeriodoOpen] = useState(false);
  const [isEditarOpen, setIsEditarOpen] = useState(false);
  const [modoEdicaoAtivo, setModoEdicaoAtivo] = useState(false);

  const periodoRef = useRef<HTMLDivElement | null>(null);
  const editarRef = useRef<HTMLDivElement | null>(null);

  function aplicarUsuarioNosForms(
    u: Usuario,
    cargoNome?: string | null,
    atuacaoNome?: string | null
  ) {
    const { nome, perfil, infoGeral } = usuarioParaForms(
      u,
      cargoNome,
      atuacaoNome
    );

    setNomeFuncionario(nome);
    setPerfilForm(perfil);
    setInfoGeralForm(infoGeral);
  }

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

        // Usuário e métricas são buscados simultaneamente
        const [respUsuario, respMetricas] = await Promise.allSettled([
          UsuarioService.ObterUsuarioPorId(String(id)),
          MetricasService.ObterMetricaPorId(String(id)),
        ]);

        if (cancelado) return;

        // Usuário é obrigatório
        if (respUsuario.status === "rejected") {
          throw respUsuario.reason;
        }

        const usuarioCarregado = respUsuario.value;

        // Cargo e atuação são consultas independentes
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

        // Armazena o funcionário
        setUsuario(usuarioCarregado);

        // Armazena cargo e atuação
        setNomeCargo(cargoNome);
        setNomeAtuacao(atuacaoNome);

        // Preenche os formulários
        aplicarUsuarioNosForms(
          usuarioCarregado,
          cargoNome,
          atuacaoNome
        );

        // Métricas são opcionais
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
        periodoRef.current &&
        !periodoRef.current.contains(target)
      ) {
        setIsPeriodoOpen(false);
      }

      if (
        editarRef.current &&
        !editarRef.current.contains(target)
      ) {
        setIsEditarOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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

  const dadosFerramentas =
    FERRAMENTAS_POR_PERIODO[periodoSelecionado];

  const periodoMetricas = formatarPeriodoMetricas(
    metricas?.periodoInicio,
    metricas?.periodoFim
  );

  const periodoAtualLabel =
    PERIODOS.find(
      (item) => item.value === periodoSelecionado
    )?.label ?? "Últimos 30 dias";

  const activePeriodoCount =
    periodoSelecionado !== "30d" ? 1 : 0;

  const activeEditarCount = modoEdicaoAtivo ? 1 : 0;

  // Dados temporários: aguardando endpoint de aptidão
  const resumoAptidao = {
    destaque:
      "Boa base em desenvolvimento Full-Stack com foco em C# e JavaScript/TypeScript.",

    pontosFortes: [
      "Estruturação de APIs e regras de negócio",
      "Componentização de interfaces e consumo de dados",
      "Boa adaptação a novas stacks e entregas recorrentes",
    ],

    observacao:
      "Pronto para avançar na trilha de arquitetura e escalabilidade.",
  };

  const dadosPerfil = [
    {
      id: "email-github",
      rotulo: "Email do GitHub",
      valor: perfilForm.emailGithub,
      icone: Mail,
      onChange: (valor: string) =>
        setPerfilForm((prev) => ({
          ...prev,
          emailGithub: valor,
        })),
    },
    {
      id: "nome-github",
      rotulo: "Nome do GitHub",
      valor: perfilForm.nomeGithub,
      icone: Code2,
      onChange: (valor: string) =>
        setPerfilForm((prev) => ({
          ...prev,
          nomeGithub: valor,
        })),
    },
    {
      id: "email",
      rotulo: "Email",
      valor: perfilForm.email,
      icone: Mail,
      onChange: (valor: string) =>
        setPerfilForm((prev) => ({
          ...prev,
          email: valor,
        })),
    },
  ];

  const informacoesGerais = [
    {
      id: "cargo",
      rotulo: "Cargo",
      valor: infoGeralForm.cargo,
      icone: Briefcase,
      onChange: (valor: string) =>
        setInfoGeralForm((prev) => ({
          ...prev,
          cargo: valor,
        })),
    },
    {
      id: "especialidade",
      rotulo: "Especialidade",
      valor: infoGeralForm.especialidade,
      icone: Layers,
      onChange: (valor: string) =>
        setInfoGeralForm((prev) => ({
          ...prev,
          especialidade: valor,
        })),
    },
    {
      id: "tempo-empresa",
      rotulo: "Tempo de Empresa",
      valor: infoGeralForm.tempoEmpresa,
      icone: Calendar,
      onChange: (valor: string) =>
        setInfoGeralForm((prev) => ({
          ...prev,
          tempoEmpresa: valor,
        })),
    },
    {
      id: "aptidao",
      rotulo: "Aptidão",
      valor: infoGeralForm.aptidao,
      icone: Code2,
      onChange: (valor: string) =>
        setInfoGeralForm((prev) => ({
          ...prev,
          aptidao: valor,
        })),
    },
  ];


  function handleAtivarEdicao() {
    setModoEdicaoAtivo(true);
    setIsEditarOpen(false);
  }

  function handleSalvarEdicao() {
    // Ainda não há integração com endpoint PUT.
    setModoEdicaoAtivo(false);
    setIsEditarOpen(false);
  }

  function handleCancelarEdicao() {
    if (usuario) {
      aplicarUsuarioNosForms(
        usuario,
        nomeCargo,
        nomeAtuacao
      );
    }

    setModoEdicaoAtivo(false);
    setIsEditarOpen(false);
  }

  if (carregando) {
    return (
      <section className={estilos.conteudoPagina}>
        <p>Carregando funcionário...</p>
      </section>
    );
  }

  if (erro) {
    return (
      <section className={estilos.conteudoPagina}>
        <p>{erro}</p>
      </section>
    );
  }

  if (!usuario) {
    return (
      <section className={estilos.conteudoPagina}>
        <p>Funcionário não encontrado.</p>
      </section>
    );
  }

  return (
    <section className={estilos.conteudoPagina}>
      <div className={estilos.cabecalhoPagina}>
        <h1 className={estilos.tituloPagina}>
          Detalhes do Funcionário
        </h1>

        <div className={estilos.barraAcoesTopo}>
          {modoEdicaoAtivo && (
            <div className={estilos.acoesEdicaoAtiva}>
              <button
                type="button"
                className={estilos.botaoSecundario}
                onClick={handleCancelarEdicao}
              >
                <X size={16} />
                <span>Cancelar</span>
              </button>

              <button
                type="button"
                className={estilos.botaoConfirmar}
                onClick={handleSalvarEdicao}
              >
                <Check size={16} />
                <span>Salvar</span>
              </button>
            </div>
          )}

          <div
            ref={editarRef}
            className={`${estilos.filterWrapper} filter-wrapper`}
          >
            <button
              type="button"
              className={`${estilos.filterToggleBtn} filter-toggle-btn`}
              onClick={() =>
                setIsEditarOpen((prev) => !prev)
              }
              aria-expanded={isEditarOpen}
              aria-controls="menu-editar-funcionario"
            >
              <Pencil
                size={18}
                strokeWidth={2.2}
                aria-hidden="true"
              />

              <span>Editar</span>

              {activeEditarCount > 0 && (
                <span
                  className={`${estilos.filterBadge} filter-badge`}
                >
                  Editando
                </span>
              )}

              <img
                src="/icon/IDown.svg"
                alt=""
                className={`${estilos.buttonIcon} ${
                  estilos.filterChevron
                } button-icon filter-chevron ${
                  isEditarOpen
                    ? `${estilos.open} open`
                    : ""
                }`}
              />
            </button>

            {isEditarOpen && (
              <div
                id="menu-editar-funcionario"
                className={estilos.dropdownMenu}
              >
                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleAtivarEdicao}
                >
                  <span>Habilitar edição dos campos</span>
                </button>

                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleSalvarEdicao}
                >
                  <span>Salvar alterações</span>
                </button>

                <button
                  type="button"
                  className={estilos.dropdownItem}
                  onClick={handleCancelarEdicao}
                >
                  <span>Restaurar valores originais</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* GRADE PRINCIPAL */}

      <div className={estilos.gradePrincipal}>
        {/* COLUNA 1: PERFIL */}

        <section
          className={`${estilos.card} ${estilos.cardPerfilUnico}`}
        >
          {modoEdicaoAtivo ? (
            <input
              type="text"
              aria-label="Nome do Funcionário"
              value={nomeFuncionario}
              onChange={(e) =>
                setNomeFuncionario(e.target.value)
              }
              className={estilos.inputTituloCard}
            />
          ) : (
            <h2 className={estilos.subtituloCard}>
              {nomeFuncionario}
            </h2>
          )}

          <div className={estilos.containerFoto}>
            <img
              src={
                usuario.imagem ||
                "/icon/IShouldFuncionario.SVG"
              }
              alt="Foto do Funcionário"
              className={estilos.fotoFuncionario}
            />
          </div>

          <div className={estilos.listaCampos}>
            {dadosPerfil.map((item) => {
              const Icone = item.icone;

              return (
                <div
                  key={item.id}
                  className={estilos.campoItem}
                >
                  <label
                    className={estilos.rotuloCampo}
                    htmlFor={item.id}
                  >
                    {item.rotulo}
                  </label>

                  <div className={estilos.inputWrapper}>
                    <Icone
                      className={estilos.icone}
                      size={16}
                    />

                    <input
                      id={item.id}
                      type="text"
                      readOnly={!modoEdicaoAtivo}
                      value={item.valor}
                      onChange={(e) =>
                        item.onChange(e.target.value)
                      }
                      className={estilos.inputCampo}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className={estilos.divisorSecao}>
            <h2 className={estilos.subtituloSecaoInterna}>
              Informações Gerais
            </h2>
          </div>

          <div className={estilos.listaCampos}>
            {informacoesGerais.map((item) => {
              const Icone = item.icone;

              return (
                <div
                  key={item.id}
                  className={estilos.campoItem}
                >
                  <label
                    className={estilos.rotuloCampo}
                    htmlFor={item.id}
                  >
                    {item.rotulo}
                  </label>

                  <div className={estilos.inputWrapper}>
                    <Icone
                      className={estilos.icone}
                      size={16}
                    />

                    <input
                      id={item.id}
                      type="text"
                      readOnly={!modoEdicaoAtivo}
                      value={item.valor}
                      onChange={(e) =>
                        item.onChange(e.target.value)
                      }
                      className={estilos.inputCampo}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            className={`${estilos.botaoPrimario} ${estilos.botaoTrilha}`}
          >
            <Route size={16} />
            Trilha de aptidão
          </button>
        </section>

        {/* COLUNA 2: DESEMPENHO E APTIDÃO */}

        <div className={estilos.colunaDupla}>
          <section className={estilos.card}>
            <div className={estilos.cabecalhoCard}>
              <h2 className={estilos.subtituloCardSemBorda}>
                Gráfico de Desempenho
              </h2>

              <div
                ref={periodoRef}
                className={`${estilos.filterWrapper} filter-wrapper`}
              >
                <button
                  type="button"
                  className={`${estilos.filterToggleBtn} ${estilos.filterToggleBtnCompacto} filter-toggle-btn`}
                  onClick={() =>
                    setIsPeriodoOpen((prev) => !prev)
                  }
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
                    <span
                      className={`${estilos.filterBadge} filter-badge`}
                    >
                      {periodoSelecionado}
                    </span>
                  )}

                  <img
                    src="/icon/IDown.svg"
                    alt=""
                    className={`${estilos.buttonIcon} ${
                      estilos.filterChevron
                    } button-icon filter-chevron ${
                      isPeriodoOpen
                        ? `${estilos.open} open`
                        : ""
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
                            selecionado
                              ? estilos.dropdownItemAtivo
                              : ""
                          }`}
                          onClick={() => {
                            setPeriodoSelecionado(opcao.value);
                            setIsPeriodoOpen(false);
                          }}
                        >
                          <span>{opcao.label}</span>

                          {selecionado && (
                            <Check size={15} />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            <div
              className={`${estilos.areaInterna} ${estilos.formatoA}`}
            >
              {metricasDesempenho.length === 0 ? (
                <p>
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
                    <small>
                      Período das métricas: {periodoMetricas}
                    </small>
                  )}
                </>
              )}
            </div>
          </section>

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
        </div>

        {/* COLUNA 3: FERRAMENTAS */}

        <section
          className={`${estilos.card} ${estilos.cardFerramentas}`}
        >
          <h2 className={estilos.subtituloCard}>
            Ferramentas
          </h2>

          <div className={estilos.areaInterna}>
            <CustomPieChart data={dadosFerramentas} />
          </div>
        </section>
      </div>
    </section>
  );
}
