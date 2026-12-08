"use client";
import React, { useEffect, useMemo, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import {
  ListChecks,
  Info,
  Calendar,
  FolderGit2,
  Code2,
  Activity,
  Layers,
  FileText,
  ExternalLink,
  BookOpen,
  Bug,
  ShieldAlert,
  X,
  Pencil,
} from "lucide-react";
import {
  CustomPieChart,
  PieDataItem,
} from "@/src/components/ui/(graficos)/pie/CustomPieChart";
import { Projeto } from "@/src/@types/projeto";
import { projetoService } from "@/src/services/projetoService";
import styles from "./DetalhesProjeto.module.css";
import { IssuesNumero, IssueSonar } from "@/src/@types/sonarqube";
import { sonarQubeFrontService } from "@/src/services/sonarQubeService";
import { usuarioEhTechLead } from "@/src/utils/auth";
import { ApiStatusState } from "@/src/components/ui/api-status/ApiStatusState";

const CORES_GRAFICO = [
  "#390c88",
  "#710ec8",
  "#f9ee72",
  "#1cda88",
  "#9660e0",
  "#f2381f",
];

function hashTexto(texto: string): number {
  let hash = 0;
  for (let i = 0; i < texto.length; i += 1) {
    hash = (hash * 31 + texto.charCodeAt(i)) >>> 0;
  }
  return hash;
}

// Percentuais estáveis por projeto: a mesma semente sempre gera a mesma divisão
function gerarPercentuais(sementes: string[], total = 100): number[] {
  if (sementes.length === 0) return [];

  const pesos = sementes.map((semente) => (hashTexto(semente) % 1000) + 1);
  const somaPesos = pesos.reduce((acc, peso) => acc + peso, 0);
  const brutos = pesos.map((peso) => (peso / somaPesos) * total);
  const percentuais = brutos.map((valor) => Math.floor(valor));

  let restante = total - percentuais.reduce((acc, valor) => acc + valor, 0);
  const maioresResiduos = brutos
    .map((valor, index) => ({ index, residuo: valor - Math.floor(valor) }))
    .sort((a, b) => b.residuo - a.residuo);

  for (let i = 0; i < restante; i += 1) {
    percentuais[maioresResiduos[i % maioresResiduos.length].index] += 1;
  }

  return percentuais;
}

function GithubIcon({
  size = 22,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

// Só transforma em <a> se for http(s); evita links "javascript:" vindos do banco
function ehUrlHttp(valor: string) {
  return /^https?:\/\//i.test(valor.trim());
}

export default function DetalhesProjetoPage() {
  const params = useParams<{ id?: string }>();
  const projectId = params?.id;

  const [projeto, setProjeto] = useState<Projeto | null>(null);

  const [issues, setIssues] = useState<IssueSonar[]>([]);
  const [loadingIssues, setLoadingIssues] = useState(false);
  const [errorIssues, setErrorIssues] = useState<string | null>(null);
  const [issuesNumero, setIssuesNumero] = useState<IssuesNumero | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalDocAberto, setModalDocAberto] = useState(false);
  const [modalIssuesAberto, setModalIssuesAberto] = useState(false);
  const [ehTechLead, setEhTechLead] = useState(false);

  useEffect(() => {
    setEhTechLead(usuarioEhTechLead());
  }, []);

  const carregarProjeto = useCallback(async () => {
    if (!projectId) {
      setError("ID do projeto não informado.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const dadosProjeto = await projetoService.obterProjetoPorId(projectId);
      if (dadosProjeto === null) {
        setError("Projeto não encontrado.");
        setProjeto(null);
      } else {
        setProjeto(dadosProjeto);
      }
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Não foi possível carregar os detalhes do projeto."
      );
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    carregarProjeto();
  }, [carregarProjeto]);

  const carregarIssues = useCallback(async () => {
    if (!projectId) return;

    try {
      setLoadingIssues(true);
      setErrorIssues(null);

      const lista = await sonarQubeFrontService.listarIssuesProjeto(projectId);
      const quantidadeIssues = await sonarQubeFrontService.listarNumeroIssuesProjeto(projectId);
      
      setIssuesNumero(quantidadeIssues);
      setIssues(Array.isArray(lista) ? lista : []);
    } catch (err: any) {
      setErrorIssues(
        err?.response?.data?.message ||
        err?.message ||
        "Não foi possível carregar as issues do SonarQube."
      );
      setIssues([]);
    } finally {
      setLoadingIssues(false);
    }
  }, [projectId]);

  useEffect(() => {
    if (modalIssuesAberto && projectId) {
      carregarIssues();
    }
  }, [modalIssuesAberto, projectId, carregarIssues]);

  useEffect(() => {
    if (!modalDocAberto && !modalIssuesAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalDocAberto(false);
        setModalIssuesAberto(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalDocAberto, modalIssuesAberto]);

  const pieData: PieDataItem[] = useMemo(() => {
    const tecnologias = projeto?.tecnologias ?? [];

    if (!projeto || tecnologias.length === 0) {
      return [];
    }

    const percentuais = gerarPercentuais(
      tecnologias.map((tec) => `${projeto.projetoId}-${tec.tecnologiaId}`)
    );

    return tecnologias.map((tec, index) => ({
      id: tec.tecnologiaId,
      value: percentuais[index] ?? 0,
      label: tec.nomeTecnologia,
      color: CORES_GRAFICO[index % CORES_GRAFICO.length],
    }));
  }, [projeto]);

  if (loading) {
    return (
      <div className={`flex-1 panel-enter ${styles.detalhesPage}`}>
        <header className="header-projetos">
          <h1>Detalhes do Projeto</h1>
        </header>
        <ApiStatusState loading loadingText="Carregando detalhes do projeto" />
      </div>
    );
  }

  if (error || !projeto) {
    return (
      <div className={`flex-1 panel-enter ${styles.detalhesPage}`}>
        <header className="header-projetos">
          <h1>Detalhes do Projeto</h1>
        </header>
        <ApiStatusState
          error={error || "Projeto não encontrado."}
          onRetry={carregarProjeto}
        />
        <div className="flex gap-3">
          <Link
            href="/ListaProjetos"
            className="big-button"
            style={{ width: "fit-content", padding: "0.55rem 1.5rem" }}
          >
            Voltar para a Lista
          </Link>
        </div>
      </div>
    );
  }

  const periodoTexto =
    projeto.dataCriacao && projeto.prazo
      ? `${projeto.dataCriacao} - ${projeto.prazo}`
      : projeto.dataCriacao || projeto.prazo || "N/A";

  return (
    <div className={`flex-1 panel-enter ${styles.detalhesPage}`}>
      <header className="header-projetos">
        <h1>Detalhes de {projeto.nome}</h1>
      </header>

      <div className={`projetos-controls ${styles.controlsRow}`}>
        <Link
          href={`/to-do/projetoId=${encodeURIComponent(projeto.projetoId)}`}
          className={styles.todoBtn}
        >
          <ListChecks size={22} strokeWidth={2.2} />
          <span>To-Do List</span>
        </Link>

        <button
          type="button"
          onClick={() => setModalIssuesAberto(true)}
          className={styles.issuesBtn}
        >
          <Bug size={22} strokeWidth={2.2} />
          <span>Exibir Issues</span>
        </button>

        {ehTechLead && (
          <Link
            href={`/NovoProjeto?id=${encodeURIComponent(projeto.projetoId)}`}
            className={styles.editBtn}
          >
            <Pencil size={22} />
            <span>Editar Projeto</span>
          </Link>
        )}
      
      </div>
      

      <div className={styles.detalhesGrid}>
        <div className={styles.colunaEsquerda}>
          <section className={`${styles.sectionCard} ${styles.sectionCardFull}`}>
            <div className={styles.sectionHeader}>
              <FolderGit2
                size={24}
                strokeWidth={2.2}
                className={styles.sectionIcon}
              />
              <h2>Informações Gerais</h2>
            </div>

            <div className={styles.badgesRow}>
              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Status</span>
                <div className={styles.infoItem}>
                  <Activity
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>{projeto.status || "N/A"}</span>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Tipo de Projeto</span>
                <div className={styles.infoItem}>
                  <Layers
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>{projeto.nomeTipo || "N/A"}</span>
                </div>
              </div>
            </div>

            <ul className={styles.infoLista}>
              <li className={styles.infoBlock}>
                <span className={styles.itemLabel}>Link do Repositório</span>
                <div className={styles.infoItem}>
                  <GithubIcon size={22} className={styles.infoIcon} />
                  {projeto.linkRepositorio ? (
                    <a
                      href={projeto.linkRepositorio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.repoLink}
                    >
                      {projeto.linkRepositorio}
                    </a>
                  ) : (
                    <span>N/A</span>
                  )}
                </div>
              </li>

              <li className={styles.infoBlock}>
                <span className={styles.itemLabel}>Responsável pelo Cadastro</span>
                <div className={styles.infoItem}>
                  <Info
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>
                    {projeto.nomeAutor
                      ? `${projeto.nomeAutor} Cadastrou o Projeto`
                      : "Responsável não informado"}
                  </span>
                </div>
              </li>

              <li className={styles.infoBlock}>
                <span className={styles.itemLabel}>Período</span>
                <div className={styles.infoItem}>
                  <Calendar
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>{periodoTexto}</span>
                </div>
              </li>
            </ul>

            <div className={styles.docModalTriggerWrap}>
              <button
                type="button"
                onClick={() => setModalDocAberto(true)}
                className={styles.docModalBtn}
              >
                <BookOpen size={20} strokeWidth={2.2} />
                <span>Descrição e Documentação</span>
              </button>
            </div>
          </section>
        </div>

        <section className={`container-25op ${styles.ferramentasContainer}`}>
          <div
            className={`${styles.sectionHeader} ${styles.sectionHeaderCentered}`}
          >
            <Code2 size={24} strokeWidth={2.2} className={styles.sectionIcon} />
            <h2>Ferramentas no Projeto</h2>
          </div>

          <div className={styles.graficoWrapper}>
            {pieData.length > 0 ? (
              <CustomPieChart data={pieData} />
            ) : (
              <p className={styles.graficoVazio}>
                Nenhuma tecnologia associada a este projeto.
              </p>
            )}
          </div>
        </section>
      </div>

      {modalDocAberto &&
        createPortal(
          <div
            className={styles.modalBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-doc-titulo"
            onClick={() => setModalDocAberto(false)}
          >
          <div
            className={styles.modalCard}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <BookOpen
                  size={22}
                  strokeWidth={2.2}
                  className={styles.sectionIcon}
                />
                <h2 id="modal-doc-titulo">Descrição e Documentação</h2>
              </div>
              <button
                type="button"
                aria-label="Fechar modal"
                onClick={() => setModalDocAberto(false)}
                className={styles.modalCloseBtn}
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>

            <div className={styles.modalBody}>
              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Descrição</span>
                <div className={styles.descricaoBox}>
                  <FileText
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <p className={styles.descricaoTexto}>
                    {projeto.descricao ||
                      "Nenhuma descrição informada para este projeto."}
                  </p>
                </div>
              </div>

              <div className={styles.infoBlock}>
                <span className={styles.itemLabel}>Links de Documentação</span>
                <div className={styles.docsLista}>
                  {(projeto.documentacoes ?? []).length === 0 ? (
                    <span className={styles.sonarSubinfo}>
                      Nenhuma documentação cadastrada para este projeto.
                    </span>
                  ) : (
                    projeto.documentacoes.map((doc, index) => (
                      <div key={doc.documentacaoId} className={styles.docRow}>
                        <ExternalLink
                          size={20}
                          strokeWidth={2.2}
                          className={styles.infoIcon}
                        />
                        <div className={styles.docMeta}>
                          <span className={styles.docTitulo}>
                            Documentação {index + 1}
                          </span>
                          {ehUrlHttp(doc.documentacao) ? (
                            <a
                              href={doc.documentacao}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.repoLink}
                            >
                              {doc.documentacao}
                            </a>
                          ) : (
                            <span className={styles.sonarSubinfo}>
                              {doc.documentacao}
                            </span>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => setModalDocAberto(false)}
                  className={styles.modalOkBtn}
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}

      {modalIssuesAberto &&
        createPortal(
          <div
            className={styles.modalBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-issues-titulo"
            onClick={() => setModalIssuesAberto(false)}
          >
          <div
            className={styles.modalCard}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleGroup}>
                <Bug
                  size={22}
                  strokeWidth={2.2}
                  className={styles.sectionIcon}
                />
                <h2 id="modal-issues-titulo">Issues (SonarQube)</h2>
              </div>
              <button
                type="button"
                aria-label="Fechar modal de issues"
                onClick={() => setModalIssuesAberto(false)}
                className={styles.modalCloseBtn}
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>

            <div className={styles.modalBody}>
              {loadingIssues ? (
                <ApiStatusState
                  loading
                  loadingText="Carregando issues do SonarQube"
                />
              ) : errorIssues ? (
                <div className={styles.sonarPlaceholderBanner}>
                  <ShieldAlert
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>{errorIssues}</span>
                </div>
              ) : issues.length === 0 ? (
                <div className={styles.sonarPlaceholderBanner}>
                  <ShieldAlert
                    size={22}
                    strokeWidth={2.2}
                    className={styles.infoIcon}
                  />
                  <span>
                    Nenhuma issue encontrada para o projeto {projeto.nome}.
                  </span>
                </div>
              ) : (
                <>
                  <div className={styles.sonarResumoGrid}>
                    <div className={styles.sonarResumoCard}>
                      <span className={styles.itemLabel}>Bugs</span>
                      <span className={styles.sonarResumoValor}>{issuesNumero?.bugs ?? "--"}</span>
                    </div>

                    <div className={styles.sonarResumoCard}>
                      <span className={styles.itemLabel}>Vulnerabilidades</span>
                      <span className={styles.sonarResumoValor}>{issuesNumero?.vulnerabilidades ?? "--"}</span>
                    </div>

                    <div className={styles.sonarResumoCard}>
                      <span className={styles.itemLabel}>Code Smells</span>
                      <span className={styles.sonarResumoValor}>{issuesNumero?.codeSmells ?? "--"}</span>
                    </div>
                  </div>

                  <div className={styles.docsLista}>
                    {issues.map((issue) => (
                      <div key={issue.chave} className={styles.sonarIssueCard}>
                        <div className={styles.sonarIssueTop}>
                          <span className={styles.docTitulo}>
                            {issue.mensagem}
                          </span>

                          <span className={styles.sonarBadge}>
                            {issue.severidade} • {issue.tipo}
                          </span>
                        </div>

                        <span className={styles.sonarSubinfo}>
                          {issue.componente
                            ? `Arquivo: ${issue.componente}${issue.linha ? `:${issue.linha}` : ""
                            }`
                            : "Arquivo não informado"}
                        </span>

                        {issue.regra && (
                          <span className={styles.sonarSubinfo}>
                            Regra: {issue.regra}
                          </span>
                        )}

                        {issue.status && (
                          <span className={styles.sonarSubinfo}>
                            Status: {issue.status}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className={styles.modalFooter}>
              <button
                type="button"
                onClick={() => setModalIssuesAberto(false)}
                className={styles.modalOkBtn}
              >
                Fechar
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}