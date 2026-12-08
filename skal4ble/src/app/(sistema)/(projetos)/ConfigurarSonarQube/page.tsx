"use client";

import React from "react";
import {
  ShieldCheck,
  GitBranch,
  Copy,
  Check,
  KeyRound,
  Trash2,
  AlertTriangle,
  Info,
} from "lucide-react";
import {
  useConfigurarSonarQube,
  SonarWorkflowTipo,
  SonarRunnerOS,
} from "@/src/hooks/useConfigurarSonarQube";
import npStyles from "@/src/app/(sistema)/(projetos)/NovoProjeto/NP.module.css";
import styles from "./ConfigurarSonarQube.module.css";

interface ConfigurarSonarQubeProps {
  projetoSonarId?: string;
  projetoId?: number | string;
  projectKey?: string;
  sonarHostUrl?: string;
  onVoltar?: () => void;
  onPular?: () => void;
  onConcluir?: (dados: {
    workflowTipo: SonarWorkflowTipo;
    os?: SonarRunnerOS;
    tokenGerado: boolean;
    pulado?: boolean;
  }) => void;
}

const WORKFLOW_OPTIONS: SonarWorkflowTipo[] = ["Maven", "JS/TS & Web", ".NET"];
const OS_OPTIONS: SonarRunnerOS[] = ["Linux", "Windows", "macOS"];

export default function ConfigurarSonarQube({
  projetoSonarId,
  projetoId,
  projectKey = "SkaL4ble",
  sonarHostUrl = "http://localhost:9000",
  onVoltar,
  onPular,
  onConcluir,
}: ConfigurarSonarQubeProps) {
  const {
    workflowTipo,
    setWorkflowTipo,
    osSelecionado,
    setOsSelecionado,
    tokenGerado,
    gerandoToken,
    erroToken,
    tokenConfirmado,
    copiadoKey,
    sonarPropertiesContent,
    yamlContent,
    copiarTexto,
    handleGerarToken,
    handleConfirmarToken,
    handleDescartarTokenVisual,
    handleVoltarClick,
    handlePularClick,
    handleSubmit,
  } = useConfigurarSonarQube({
    projetoSonarId,
    projetoId,
    projectKey,
    sonarHostUrl,
    onVoltar,
    onPular,
    onConcluir,
  });

  return (
    <>
      <header className={`header-form ${npStyles.formWrapperHeader}`}>
        <h1>Configurar SonarQube — GitHub Actions</h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className={`container-25op form-card flex-1 panel-enter ${npStyles.formWrapper}`}
      >
        <div className={styles.sectionStack}>
          {/* SEÇÃO 1: GITHUB SECRETS */}
          <section className="form-section-card">
            <div className="form-section-header">
              <ShieldCheck
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>1. Create GitHub Secrets</h3>
            </div>

            <p className={styles.introText}>
              No seu repositório do GitHub, vá em{" "}
              <strong>Settings &gt; Secrets and variables &gt; Actions</strong>{" "}
              e crie os seguintes secrets (método de análise:{" "}
              <strong>GitHub CI</strong>):
            </p>

            {/* Secret 1: SONAR_TOKEN */}
            <div className={styles.secretBox}>
              <div className={styles.secretRow}>
                <div className={styles.secretMeta}>
                  <span className={styles.secretLabel}>Name:</span>
                  <code className={styles.codePill}>SONAR_TOKEN</code>
                  <button
                    type="button"
                    onClick={() =>
                      copiarTexto("SONAR_TOKEN", "secret-token-name")
                    }
                    className={styles.chipButtonOutline}
                    aria-label="Copiar nome SONAR_TOKEN"
                  >
                    {copiadoKey === "secret-token-name" ? (
                      <>
                        <Check size={14} /> Copiado
                      </>
                    ) : (
                      <>
                        <Copy size={14} /> Copy
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleGerarToken}
                  disabled={gerandoToken}
                  className={styles.chipButton}
                >
                  <KeyRound size={15} strokeWidth={2.2} />
                  {gerandoToken ? "Gerando Token..." : "Generate a Token"}
                </button>
              </div>

              {erroToken && (
                <p role="alert" className={styles.errorText}>
                  {erroToken}
                </p>
              )}

              {tokenGerado && (
                <div className={styles.tokenBox}>
                  <span className={styles.secretLabel}>
                    Analyze &ldquo;{projectKey}&rdquo;:
                  </span>

                  <div className={styles.tokenInputRow}>
                    <input
                      type="text"
                      readOnly
                      value={tokenGerado}
                      className={styles.tokenInput}
                    />

                    <button
                      type="button"
                      onClick={() => copiarTexto(tokenGerado, "token-valor")}
                      className={styles.chipButtonOutline}
                      aria-label="Copiar token gerado"
                    >
                      {copiadoKey === "token-valor" ? (
                        <>
                          <Check size={14} /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleDescartarTokenVisual}
                      className="multiselect-tag-remove"
                      aria-label="Ocultar token da tela"
                      title="Ocultar token da tela"
                    >
                      <Trash2 size={16} strokeWidth={2.2} />
                    </button>
                  </div>

                  <div className={styles.tokenWarning}>
                    <AlertTriangle
                      size={17}
                      style={{ flexShrink: 0, marginTop: "0.1rem" }}
                    />
                    <span>
                      New token <strong>&ldquo;{tokenGerado}&rdquo;</strong> has
                      been created. Make sure you copy it now, you won&apos;t
                      be able to see it again!
                    </span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      onClick={handleConfirmarToken}
                      className={styles.chipButton}
                    >
                      Continue
                    </button>
                  </div>
                </div>
              )}

              {tokenConfirmado && !tokenGerado && (
                <p className={styles.mutedNote}>
                  Token gerado e confirmado. Caso precise de outro, clique em{" "}
                  <strong>Generate a Token</strong> novamente.
                </p>
              )}
            </div>

            {/* Secret 2: SONAR_HOST_URL */}
            <div className={styles.secretBox}>
              <div className={styles.secretRow}>
                <div className={styles.secretMeta}>
                  <span className={styles.secretLabel}>Name:</span>
                  <code className={styles.codePill}>SONAR_HOST_URL</code>
                  <span className={styles.secretLabel}>Value:</span>
                  <code className={styles.codePill}>{sonarHostUrl}</code>
                </div>

                <button
                  type="button"
                  onClick={() => copiarTexto(sonarHostUrl, "sonar-host-url")}
                  className={styles.chipButtonOutline}
                >
                  {copiadoKey === "sonar-host-url" ? (
                    <>
                      <Check size={14} /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy URL
                    </>
                  )}
                </button>
              </div>
            </div>
          </section>

          {/* SEÇÃO 2: WORKFLOW YAML FILE */}
          <section className="form-section-card">
            <div className="form-section-header">
              <GitBranch
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>2. Create Workflow YAML File</h3>
            </div>

            <div className="form-group">
              <label className="form-field-label">
                What option best describes your project?
              </label>

              <div
                role="group"
                aria-label="Tipo de workflow do projeto"
                className={styles.optionGroup}
              >
                {WORKFLOW_OPTIONS.map((opcao) => {
                  const ativo = workflowTipo === opcao;
                  return (
                    <button
                      key={opcao}
                      type="button"
                      onClick={() => setWorkflowTipo(opcao)}
                      className={
                        ativo
                          ? styles.chipButtonActive
                          : styles.chipButtonOutline
                      }
                    >
                      {opcao}
                    </button>
                  );
                })}
              </div>
            </div>

            {workflowTipo === "JS/TS & Web" && (
              <>
                <div className="form-group" style={{ marginTop: "1rem" }}>
                  <div className={styles.codeHeader}>
                    <label
                      className="form-field-label"
                      style={{ margin: 0 }}
                    >
                      Create a <code>sonar-project.properties</code> file in
                      your repository and paste the following code:
                    </label>

                    <button
                      type="button"
                      onClick={() =>
                        copiarTexto(sonarPropertiesContent, "sonar-properties")
                      }
                      className={styles.chipButtonOutline}
                    >
                      {copiadoKey === "sonar-properties" ? (
                        <>
                          <Check size={14} /> Copiado
                        </>
                      ) : (
                        <>
                          <Copy size={14} /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <pre className={styles.codeBlock}>
                    <code>{sonarPropertiesContent}</code>
                  </pre>

                  <div className={styles.infoBanner}>
                    <Info size={16} style={{ flexShrink: 0 }} />
                    <span>
                      Repeat this step for all the projects in your monorepo
                    </span>
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: "1rem" }}>
                  <label className="form-field-label">What is your OS?</label>

                  <div
                    role="group"
                    aria-label="Sistema operacional do runner"
                    className={styles.optionGroup}
                  >
                    {OS_OPTIONS.map((os) => {
                      const ativo = osSelecionado === os;
                      return (
                        <button
                          key={os}
                          type="button"
                          onClick={() => setOsSelecionado(os)}
                          className={
                            ativo
                              ? styles.chipButtonActive
                              : styles.chipButtonOutline
                          }
                        >
                          {os}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <div className="form-group" style={{ marginTop: "1rem" }}>
              <div className={styles.codeHeader}>
                <label className="form-field-label" style={{ margin: 0 }}>
                  {workflowTipo === "JS/TS & Web" ? "4. " : ""}
                  Create or update your{" "}
                  <code>.github/workflows/build.yml</code> YAML file with the
                  following content:
                </label>

                <button
                  type="button"
                  onClick={() => copiarTexto(yamlContent, "yaml-workflow")}
                  className={styles.chipButtonOutline}
                >
                  {copiadoKey === "yaml-workflow" ? (
                    <>
                      <Check size={14} /> Copiado
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy
                    </>
                  )}
                </button>
              </div>

              <pre className={styles.codeBlock}>
                <code>{yamlContent}</code>
              </pre>
            </div>
          </section>

          {/* NAVEGAÇÃO */}
          <div className="form-actions-start">
            {onVoltar && (
              <button
                type="button"
                onClick={handleVoltarClick}
                className="big-button-voltar"
              >
                Voltar
              </button>
            )}

            <button
              type="button"
              onClick={handlePularClick}
              className="big-button-voltar"
            >
              Pular por Agora
            </button>

            <button type="submit" className="big-button">
              Concluir
            </button>
          </div>
        </div>
      </form>
    </>
  );
}