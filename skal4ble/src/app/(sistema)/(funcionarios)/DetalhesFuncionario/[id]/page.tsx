"use client";

import { useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  Activity, Briefcase, Bug, Calendar, Check, ChevronDown, Code2,
  Info, Layers, Mail, Pencil, Route, ShieldAlert, User, X,
} from "lucide-react";
import estilos from "./detalhes-funcionarios.module.css";
import { InitialsAvatar } from "@/src/components/ui/avatar/InitialsAvatar";
import { CustomDatePicker } from "@/src/components/ui/date/CustomDatePicker";
import { ApiStatusState } from "@/src/components/ui/api-status/ApiStatusState";
import { useDetalhesFuncionario } from "@/src/hooks/funcionarioHooks/useDetalhesFuncionario";
import { CustomPieChart, PieDataItem } from "@/src/components/ui/(graficos)/pie/CustomPieChart";

const CORES_TECNOLOGIAS = ["#390c88", "#710ec8", "#1cda88", "#9660e0", "#f9c846", "#f2381f"];

export default function DetalhesFuncionariosPage() {
  const {
    AJUDA_METRICAS,
    carregando, erro, usuario, perfilInfo, infoGeral,
    editando, formEdicao, setFormEdicao, cargos, atuacoes, salvandoEdicao,
    feedbackEdicao, ehTechLead,
    modalIssuesAberto, setModalIssuesAberto, issuesSonar, carregandoIssues,
    erroIssues, resumoIssues,
    isEditarOpen, setIsEditarOpen,
    modalInfoAberto, setModalInfoAberto, isJsonInfoOpen, setIsJsonInfoOpen,
    secoesInfoMetrica, jsonMetrica, avisoInfoPeriodo,
    isPeriodoOpen, setIsPeriodoOpen,
    editarRef, periodoRef,
    periodoSelecionado, setPeriodoSelecionado, periodoTemDados,
    metricas,
    carregandoMetricas, metricasDesempenho, periodoMetricas,
    periodoAtualLabel,
    activeEditarCount,
    camposPerfil, camposGerais,
    handleAtivarEdicao, handleSalvarEdicao, handleCancelarEdicao,
    nomeExibicao,
    opcoesPeriodoDisponiveis
  } = useDetalhesFuncionario();

  const [metricaExplicada, setMetricaExplicada] = useState<string | null>(null);

  const dadosGraficoTecnologias: PieDataItem[] = useMemo(() => {
    return (usuario?.tecnologias ?? []).map((tecnologia, index) => ({
      id: tecnologia.tecnologiaId,
      value: Math.max(0, Number(tecnologia.percentualGitHub) || 0),
      label: tecnologia.nomeTecnologia,
      color: CORES_TECNOLOGIAS[index % CORES_TECNOLOGIAS.length],
    }));
  }, [usuario]);

  const metricaModal = metricaExplicada
    ? metricasDesempenho.find((item) => item.nome === metricaExplicada) ?? null
    : null;

  const explicacaoMetrica = metricaModal
    ? AJUDA_METRICAS.find((item) => item.nome === metricaModal.nome) ?? null
    : null;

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
          onClick={() => {
            window.location.href = `/TrilhaFuncionario?usuarioId=${usuario.usuarioId}`;
          }}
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
                className={`${estilos.chevronAcao} ${isEditarOpen ? estilos.chevronAcaoAberta : ""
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
          className={`${estilos.feedbackEdicao} ${feedbackEdicao.tipo === "sucesso"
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

        {/* COLUNA DIREITA: métricas e tecnologias em cartões separados */}
        <div className={estilos.colunaDireita}>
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

            <div className={estilos.acoesCabecalhoDesempenho}>
              <div
                ref={periodoRef}
                className={`${estilos.filterWrapper} filter-wrapper`}
              >
                <button
                  type="button"
                  className={`${estilos.botaoAcaoPrincipal} ${estilos.botaoCompacto}`}
                  onClick={() => setIsPeriodoOpen((prev) => !prev)}
                  disabled={carregandoMetricas}
                  aria-expanded={isPeriodoOpen}
                  aria-controls="menu-periodo-funcionario"
                >
                  <span>Período</span>

                  {periodoSelecionado !== "atual" && (
                    <span className={estilos.filterBadge}>
                      {periodoSelecionado}
                    </span>
                  )}

                  <ChevronDown
                    size={18}
                    strokeWidth={2.4}
                    aria-hidden="true"
                    className={`${estilos.chevronAcao} ${isPeriodoOpen ? estilos.chevronAcaoAberta : ""
                      }`}
                  />
                </button>

                {isPeriodoOpen && (
                  <div
                    id="menu-periodo-funcionario"
                    className={estilos.dropdownMenu}
                  >
                    {opcoesPeriodoDisponiveis.map((opcao) => {
                      const selecionado = opcao.value === periodoSelecionado;

                      return (
                        <button
                          key={opcao.value}
                          type="button"
                          className={`${estilos.dropdownItem} ${selecionado ? estilos.dropdownItemAtivo : ""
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

              <button
                type="button"
                className={estilos.botaoInfoMetrica}
                onClick={() => setModalInfoAberto(true)}
                aria-haspopup="dialog"
                aria-label="Ver todas as informações da métrica"
                title="Ver todas as informações da métrica (Swagger)"
              >
                <Info size={18} strokeWidth={2.4} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className={estilos.areaInterna}>
            {carregandoMetricas ? (
              <p className={estilos.textoVazio}>Carregando métricas...</p>
            ) : metricasDesempenho.length === 0 ? (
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
                      role="button"
                      tabIndex={0}
                      onClick={() => setMetricaExplicada(item.nome)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          setMetricaExplicada(item.nome);
                        }
                      }}
                      aria-label={`Entenda a métrica ${item.nome}`}
                      title={`Entenda a métrica ${item.nome}`}
                    >
                      <span className={estilos.valorBarra}>{item.valor}%</span>

                      <div className={estilos.trilhoBarraA}>
                        <div
                          className={estilos.preenchimentoBarra}
                          style={{
                            height: `${item.valor}%`,
                            background: item.cor,
                          }}
                        />
                      </div>

                      <span className={estilos.rotuloCurtoA}>{item.nome}</span>
                    </div>
                  ))}
                </div>

                <div className={estilos.legendaGradeA}>
                  {metricasDesempenho.map((item) => (
                    <div key={item.nome} className={estilos.itemLegenda}>
                      <span
                        className={estilos.bolinhaCor}
                        style={{ backgroundColor: item.cor }}
                      />

                      <p>
                        {item.nome} ({item.valor}%)
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>

        </section>

        <section className={`${estilos.sectionCard} ${estilos.tecnologiasContainer}`}>
          <div className={estilos.sectionHeader}>
            <Code2 size={22} strokeWidth={2.2} className={estilos.sectionIcon} />
            <h2>Tecnologias</h2>
          </div>

          {dadosGraficoTecnologias.length === 0 ? (
            <p className={estilos.textoVazio}>
              Nenhuma tecnologia associada a este funcionário.
            </p>
          ) : (
            <div className={estilos.tecnologiasConteudo}>
              <div className={estilos.graficoTecnologias}>
                <CustomPieChart data={dadosGraficoTecnologias} hideLegend />
              </div>
              <ul className={estilos.legendaTecnologias} aria-label="Tecnologias do funcionário">
                {dadosGraficoTecnologias.map((tecnologia) => (
                  <li key={tecnologia.id} className={estilos.itemTecnologia}>
                    <span
                      className={estilos.bolinhaCor}
                      style={{ backgroundColor: tecnologia.color }}
                      aria-hidden="true"
                    />
                    <span className={estilos.nomeTecnologia} title={tecnologia.label}>
                      {tecnologia.label}
                    </span>
                    <span className={estilos.valorTecnologia}>
                      {tecnologia.value.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
        </div>
      </div>

      {metricaModal && explicacaoMetrica &&
        createPortal(
          <div
            className={estilos.modalBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-explicacao-metrica-titulo"
            onClick={() => setMetricaExplicada(null)}
          >
            <div
              className={`${estilos.modalCard} ${estilos.modalCardMetrica}`}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={estilos.modalHeader}>
                <div className={estilos.modalTitleGroup}>
                  <Activity
                    size={22}
                    strokeWidth={2.2}
                    className={estilos.sectionIcon}
                  />
                  <h2 id="modal-explicacao-metrica-titulo">
                    Métrica de {metricaModal.nome}
                  </h2>
                </div>

                <button
                  type="button"
                  aria-label="Fechar explicação da métrica"
                  onClick={() => setMetricaExplicada(null)}
                  className={estilos.modalCloseBtn}
                >
                  <X size={20} strokeWidth={2.2} />
                </button>
              </div>

              <div className={estilos.modalBody}>
                <div className={estilos.metricaExplicada}>
                  <span
                    className={estilos.metricaExplicadaBolha}
                    style={{ backgroundColor: metricaModal.cor }}
                  />

                  <span className={estilos.metricaExplicadaValor}>
                    {metricaModal.valor}%
                  </span>
                </div>

                <p className={estilos.metricaExplicadaTexto}>
                  {explicacaoMetrica.descricao}
                </p>

                <p className={estilos.metricaExplicadaNota}>
                  A nota de {metricaModal.nome.toLowerCase()} varia de 0 a 100.
                  {periodoAtualLabel ? ` Período: ${periodoAtualLabel}.` : ""}
                </p>
              </div>

              <div className={estilos.modalFooter}>
                <button
                  type="button"
                  onClick={() => setMetricaExplicada(null)}
                  className={estilos.modalOkBtn}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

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
                    <span>Nenhuma issue encontrada para {nomeExibicao}.</span>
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
                              ? `Arquivo: ${issue.componente}${issue.linha ? `:${issue.linha}` : ""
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

      {modalInfoAberto &&
        createPortal(
          <div
            className={estilos.modalBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-info-metrica-titulo"
            onClick={() => setModalInfoAberto(false)}
          >
            <div
              className={`${estilos.modalCard} ${estilos.modalCardInfo}`}
              onClick={(event) => event.stopPropagation()}
            >
              <div className={estilos.modalHeader}>
                <div className={estilos.modalTitleGroup}>
                  <Info
                    size={22}
                    strokeWidth={2.2}
                    className={estilos.sectionIcon}
                  />

                  <div className={estilos.modalTitulos}>
                    <h2 id="modal-info-metrica-titulo">
                      Informações completas da métrica
                    </h2>

                    <span className={estilos.modalSubtitulo}>
                      {nomeExibicao} • {periodoAtualLabel}
                      {periodoMetricas ? ` • ${periodoMetricas}` : ""}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="Fechar modal de informações da métrica"
                  onClick={() => setModalInfoAberto(false)}
                  className={estilos.modalCloseBtn}
                >
                  <X size={20} strokeWidth={2.2} />
                </button>
              </div>

              <div className={`${estilos.modalBody} ${estilos.modalBodyInfo}`}>
                {!metricas ? (
                  <div className={estilos.sonarPlaceholderBanner}>
                    <ShieldAlert
                      size={22}
                      strokeWidth={2.2}
                      className={estilos.infoIcon}
                    />
                    <span>
                      Nenhuma métrica disponível para {nomeExibicao} neste
                      período.
                    </span>
                  </div>
                ) : (
                  <>
                    {avisoInfoPeriodo && (
                      <div className={estilos.infoAviso}>
                        <Info
                          size={18}
                          strokeWidth={2.2}
                          className={estilos.infoIcon}
                        />
                        <span>{avisoInfoPeriodo}</span>
                      </div>
                    )}

                    <div className={estilos.infoSecoes}>
                      {secoesInfoMetrica.map((secao) => {
                        const Icone = secao.icone;

                        return (
                          <section
                            key={secao.id}
                            className={`${estilos.infoSecao} ${secao.destaque
                              ? estilos.infoSecaoDestaque
                              : ""
                              }`}
                          >
                            <header className={estilos.infoSecaoHeader}>
                              <Icone
                                size={19}
                                strokeWidth={2.2}
                                className={estilos.infoSecaoIcone}
                              />

                              <div className={estilos.infoSecaoTitulos}>
                                <h3>{secao.titulo}</h3>
                                <p>{secao.descricao}</p>
                              </div>
                            </header>

                            <div className={estilos.infoCampos}>
                              {secao.campos.map((campo) => (
                                <div
                                  key={campo.id}
                                  className={`${estilos.infoCampo} ${campo.tipo === "nota"
                                    ? estilos.infoCampoNota
                                    : ""
                                    }`}
                                >
                                  <div className={estilos.infoCampoTopo}>
                                    <span className={estilos.infoCampoLabel}>
                                      {campo.rotulo}
                                    </span>

                                    {campo.calculado && (
                                      <span
                                        className={estilos.infoTagCalculado}
                                        title="Valor calculado no front-end a partir dos campos da API"
                                      >
                                        calculado
                                      </span>
                                    )}
                                  </div>

                                  <span
                                    className={`${estilos.infoCampoValor} ${campo.tipo === "texto"
                                      ? estilos.infoCampoValorMono
                                      : ""
                                      } ${campo.tipo === "vazio"
                                        ? estilos.infoCampoValorVazio
                                        : ""
                                      }`}
                                  >
                                    {campo.valor}
                                  </span>

                                  {campo.tipo === "nota" &&
                                    campo.nota != null && (
                                      <span
                                        className={estilos.infoNotaBarra}
                                        aria-hidden="true"
                                      >
                                        <span
                                          className={estilos.infoNotaPreenchimento}
                                          style={{ width: `${campo.nota}%` }}
                                        />
                                      </span>
                                    )}

                                  {campo.campoSwagger && (
                                    <code className={estilos.infoCampoChave}>
                                      {campo.campoSwagger}
                                    </code>
                                  )}
                                </div>
                              ))}
                            </div>
                          </section>
                        );
                      })}
                    </div>

                    {isJsonInfoOpen && (
                      <pre className={estilos.infoJson}>{jsonMetrica}</pre>
                    )}

                    <p className={estilos.infoFonte}>
                      Campos conforme o schema{" "}
                      <code>ListarMetricaDto</code> documentado no Swagger da
                      API.
                    </p>
                  </>
                )}
              </div>

              <div className={`${estilos.modalFooter} ${estilos.modalFooterInfo}`}>
                <button
                  type="button"
                  className={estilos.infoJsonToggle}
                  onClick={() => setIsJsonInfoOpen((prev) => !prev)}
                  aria-expanded={isJsonInfoOpen}
                  disabled={!metricas}
                >
                  <Code2 size={16} strokeWidth={2.2} aria-hidden="true" />
                  <span>{isJsonInfoOpen ? "Ocultar JSON" : "Ver JSON bruto"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setModalInfoAberto(false)}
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
