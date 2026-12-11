"use client";

import { useMemo, useState } from "react";
import { BookOpen, ChevronDown, CircleDot, FileCode2, ShieldAlert } from "lucide-react";
import { IssueSonar } from "@/src/@types/projetoTypes/sonarqube";
import estilos from "./SonarIssuesPanel.module.css";

export interface ResumoIssueCard {
  rotulo: string;
  valor: number | string;
}

interface SonarIssuesPanelProps {
  issues: IssueSonar[];
  resumoCards: ResumoIssueCard[];
}

const ORDEM_SEVERIDADES = ["BLOCKER", "CRITICAL", "MAJOR", "MINOR", "INFO"];
const SEM_SEVERIDADE = "SEM_SEVERIDADE";

function normalizarSeveridade(valor?: string) {
  const chave = (valor ?? "").trim().toUpperCase();
  return chave || SEM_SEVERIDADE;
}

function rotuloSeveridade(chave: string) {
  if (chave === SEM_SEVERIDADE) return "Sem severidade";
  return chave.charAt(0) + chave.slice(1).toLowerCase();
}

function chaveEstilo(chave: string) {
  const baixa = chave.toLowerCase();
  return ["blocker", "critical", "major", "minor", "info"].includes(baixa)
    ? baixa
    : "outra";
}

export default function SonarIssuesPanel({
  issues,
  resumoCards,
}: SonarIssuesPanelProps) {
  const [painelAberto, setPainelAberto] = useState(false);
  const [severidadeFiltro, setSeveridadeFiltro] = useState("");

  const grupos = useMemo(() => {
    const contagem = new Map<string, number>();

    for (const issue of issues) {
      const chave = normalizarSeveridade(issue.severidade);
      contagem.set(chave, (contagem.get(chave) ?? 0) + 1);
    }

    const conhecidas = ORDEM_SEVERIDADES.filter((chave) => contagem.has(chave));
    const outras = [...contagem.keys()]
      .filter(
        (chave) =>
          !ORDEM_SEVERIDADES.includes(chave) && chave !== SEM_SEVERIDADE,
      )
      .sort();
    const desconhecidas = contagem.has(SEM_SEVERIDADE) ? [SEM_SEVERIDADE] : [];

    return [...conhecidas, ...outras, ...desconhecidas].map((chave) => ({
      chave,
      rotulo: rotuloSeveridade(chave),
      total: contagem.get(chave) ?? 0,
    }));
  }, [issues]);

  const severidadeAtiva = grupos.some((grupo) => grupo.chave === severidadeFiltro)
    ? severidadeFiltro
    : "";

  const issuesFiltradas = useMemo(
    () =>
      severidadeAtiva
        ? issues.filter(
            (issue) =>
              normalizarSeveridade(issue.severidade) === severidadeAtiva,
          )
        : issues,
    [issues, severidadeAtiva],
  );

  const textoContagem =
    issuesFiltradas.length === issues.length
      ? `${issues.length} issues`
      : `${issuesFiltradas.length} de ${issues.length} issues`;

  return (
    <div className={estilos.painel}>
      <div className={estilos.resumoGrid} aria-label="Resumo das issues">
        {resumoCards.map((card) => (
          <div key={card.rotulo} className={estilos.resumoCard}>
            <span className={estilos.resumoRotulo}>{card.rotulo}</span>
            <span className={estilos.resumoValor}>{card.valor}</span>
          </div>
        ))}
      </div>

      <div className={estilos.barraFiltros}>
        <button
          type="button"
          className="filter-toggle-btn"
          onClick={() => setPainelAberto((aberto) => !aberto)}
          aria-expanded={painelAberto}
          aria-controls="filtros-issues-severidade"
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

          {severidadeAtiva && <span className="filter-badge">1</span>}

          <ChevronDown
            size={18}
            strokeWidth={2.4}
            className={`filter-chevron ${painelAberto ? "open" : ""}`}
          />
        </button>

        <span className={estilos.contagem} role="status">
          {textoContagem}
        </span>
      </div>

      {painelAberto && (
        <div
          id="filtros-issues-severidade"
          className={estilos.filtrosPainel}
          role="group"
          aria-label="Filtrar issues por severidade"
        >
          <div className={estilos.filtrosCabecalho}>
            <span>Filtrar por severidade</span>
            {severidadeAtiva && (
              <button
                type="button"
                className={estilos.limparBtn}
                onClick={() => setSeveridadeFiltro("")}
              >
                Limpar
              </button>
            )}
          </div>

          <div className={estilos.chips}>
            <button
              type="button"
              className={`${estilos.chip} ${
                severidadeAtiva ? "" : estilos.chipAtivo
              }`}
              onClick={() => setSeveridadeFiltro("")}
              aria-pressed={!severidadeAtiva}
            >
              <span>Todas</span>
              <span className={estilos.chipContagem}>{issues.length}</span>
            </button>

            {grupos.map((grupo) => (
              <button
                key={grupo.chave}
                type="button"
                className={`${estilos.chip} ${
                  severidadeAtiva === grupo.chave ? estilos.chipAtivo : ""
                }`}
                onClick={() =>
                  setSeveridadeFiltro((atual) =>
                    atual === grupo.chave ? "" : grupo.chave,
                  )
                }
                aria-pressed={severidadeAtiva === grupo.chave}
              >
                <span
                  className={`${estilos.severidadePonto} ${
                    estilos[`ponto_${chaveEstilo(grupo.chave)}`]
                  }`}
                  aria-hidden="true"
                />
                <span>{grupo.rotulo}</span>
                <span className={estilos.chipContagem}>{grupo.total}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={estilos.lista}>
        {issuesFiltradas.length === 0 ? (
          <div className={estilos.semResultados}>
            <ShieldAlert size={20} strokeWidth={2.2} aria-hidden="true" />
            <span>Nenhuma issue com a severidade selecionada.</span>
          </div>
        ) : (
          issuesFiltradas.map((issue) => {
            const chaveSeveridade = normalizarSeveridade(issue.severidade);

            return (
              <article key={issue.chave} className={estilos.issueCard}>
                <div className={estilos.issueTopo}>
                  <h3 className={estilos.issueMensagem}>{issue.mensagem}</h3>

                  <div className={estilos.badges}>
                    <span
                      className={`${estilos.severidadeBadge} ${
                        estilos[`sev_${chaveEstilo(chaveSeveridade)}`]
                      }`}
                    >
                      {rotuloSeveridade(chaveSeveridade)}
                    </span>

                    {issue.tipo && (
                      <span className={estilos.tipoBadge}>{issue.tipo}</span>
                    )}
                  </div>
                </div>

                <div className={estilos.issueMetas}>
                  <span className={estilos.meta}>
                    <FileCode2
                      size={15}
                      strokeWidth={2.1}
                      className={estilos.metaIcone}
                      aria-hidden="true"
                    />
                    {issue.componente
                      ? `${issue.componente}${
                          issue.linha ? `:${issue.linha}` : ""
                        }`
                      : "Arquivo não informado"}
                  </span>

                  {issue.regra && (
                    <span className={estilos.meta}>
                      <BookOpen
                        size={15}
                        strokeWidth={2.1}
                        className={estilos.metaIcone}
                        aria-hidden="true"
                      />
                      {issue.regra}
                    </span>
                  )}

                  {issue.status && (
                    <span className={estilos.meta}>
                      <CircleDot
                        size={15}
                        strokeWidth={2.1}
                        className={estilos.metaIcone}
                        aria-hidden="true"
                      />
                      {issue.status}
                    </span>
                  )}
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
