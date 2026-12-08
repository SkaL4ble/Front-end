"use client";

import React from "react";
import {
  AlertTriangle,
  Check,
  Copy,
  GitBranch,
  KeyRound,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import {
  useConfigurarSonarQube,
  SonarRunnerOS,
  SonarWorkflowTipo,
} from "@/src/hooks/projetoHooks/useConfigurarSonarQube";
import npStyles from "@/src/app/(sistema)/(projetos)/NovoProjeto/NP.module.css";
import styles from "./ConfigurarSonarQube.module.css";

interface ConfigurarSonarQubeProps {
  projetoId?: string;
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
  projetoId,
  onVoltar,
  onPular,
  onConcluir,
}: ConfigurarSonarQubeProps) {
  const {
    projectKey,
    sonarHostUrl,
    workflowTipo,
    setWorkflowTipo,
    osSelecionado,
    setOsSelecionado,
    tokenGerado,
    gerandoToken,
    erroToken,
    erroConfiguracao,
    carregandoConfig,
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
    projetoId,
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
        className={`form-card flex-1 panel-enter ${npStyles.formWrapper}`}
      >
        <div className={styles.sectionStack}>
          <section className="form-section-card">
            <div className="form-section-header">
              <ShieldCheck size={18} strokeWidth={2.3} className="form-section-icon" />
              <h3>1. Secrets do GitHub</h3>
            </div>

            <p className={styles.introText}>
              No repositório, acesse <strong>Settings &gt; Secrets and variables &gt; Actions</strong>.
            </p>

            {erroConfiguracao && <p role="alert" className={styles.errorText}>{erroConfiguracao}</p>}
            {carregandoConfig && <p className={styles.mutedNote}>Carregando dados do projeto...</p>}

            <div className={styles.secretBox}>
              <div className={styles.secretRow}>
                <div className={styles.secretMeta}>
                  <span className={styles.secretLabel}>Name:</span>
                  <code className={styles.codePill}>SONAR_TOKEN</code>
                  <button
                    type="button"
                    onClick={() => copiarTexto("SONAR_TOKEN", "secret-token-name")}
                    className={styles.chipButtonOutline}
                  >
                    {copiadoKey === "secret-token-name" ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar nome</>}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleGerarToken}
                  disabled={gerandoToken || carregandoConfig || !projetoId}
                  className={styles.chipButton}
                >
                  <KeyRound size={15} strokeWidth={2.2} />
                  {gerandoToken ? "Gerando token..." : "Obter token"}
                </button>
              </div>

              {erroToken && <p role="alert" className={styles.errorText}>{erroToken}</p>}

              {tokenGerado && (
                <div className={styles.tokenBox}>
                  <span className={styles.secretLabel}>Token do SonarQube:</span>
                  <div className={styles.tokenInputRow}>
                    <input type="text" readOnly value={tokenGerado} className={styles.tokenInput} />
                    <button
                      type="button"
                      onClick={() => copiarTexto(tokenGerado, "token-valor")}
                      className={styles.chipButtonOutline}
                    >
                      {copiadoKey === "token-valor" ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar token</>}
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
                    <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: "0.1rem" }} />
                    <span>Copie o token agora e salve-o no secret <strong>SONAR_TOKEN</strong> do GitHub.</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button type="button" onClick={handleConfirmarToken} className={styles.chipButton}>Continuar</button>
                  </div>
                </div>
              )}

              {tokenConfirmado && !tokenGerado && (
                <p className={styles.mutedNote}>Token obtido e confirmado. Você pode gerar outro token se necessário.</p>
              )}
            </div>

            {/* Secret 2: SONAR_HOST_URL */}
            <div className={styles.secretBox}>
              <div className={styles.secretRow}>
                <div className={styles.secretMeta}>
                  <span className={styles.secretLabel}>Name:</span>
                  <code className={styles.codePill}>SONAR_HOST_URL</code>
                  <span className={styles.secretLabel}>Value:</span>
                  <code className={styles.codePill}>
                    {sonarHostUrl || (carregandoConfig ? "Carregando URL..." : "URL não retornada pela API")}
                  </code>
                </div>

                <button
                  type="button"
                  onClick={() => copiarTexto(sonarHostUrl, "sonar-host-url")}
                  disabled={!sonarHostUrl}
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

          <section className="form-section-card">
            <div className="form-section-header">
              <GitBranch size={18} strokeWidth={2.3} className="form-section-icon" />
              <h3>2. Workflow YAML</h3>
            </div>

            <div className="form-group">
              <label className="form-field-label">Tipo de projeto</label>
              <div role="group" aria-label="Tipo de workflow do projeto" className={styles.optionGroup}>
                {WORKFLOW_OPTIONS.map((opcao) => (
                  <button
                    key={opcao}
                    type="button"
                    onClick={() => setWorkflowTipo(opcao)}
                    className={workflowTipo === opcao ? styles.chipButtonActive : styles.chipButtonOutline}
                  >
                    {opcao}
                  </button>
                ))}
              </div>
            </div>

            {workflowTipo === "JS/TS & Web" && (
              <>
                <div className="form-group" style={{ marginTop: "1rem" }}>
                  <div className={styles.codeHeader}>
                    <label className="form-field-label" style={{ margin: 0 }}>
                      Crie <code>sonar-project.properties</code> com a chave retornada pela API:
                    </label>
                    <button
                      type="button"
                      onClick={() => copiarTexto(sonarPropertiesContent, "sonar-properties")}
                      disabled={!sonarPropertiesContent}
                      className={styles.chipButtonOutline}
                    >
                      {copiadoKey === "sonar-properties" ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar</>}
                    </button>
                  </div>
                  <pre className={styles.codeBlock}><code>{sonarPropertiesContent || "A chave do SonarQube será carregada pela API."}</code></pre>
                </div>
                <div className="form-group" style={{ marginTop: "1rem" }}>
                  <label className="form-field-label">Sistema operacional do runner</label>
                  <div role="group" aria-label="Sistema operacional do runner" className={styles.optionGroup}>
                    {OS_OPTIONS.map((os) => (
                      <button
                        key={os}
                        type="button"
                        onClick={() => setOsSelecionado(os)}
                        className={osSelecionado === os ? styles.chipButtonActive : styles.chipButtonOutline}
                      >
                        {os}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="form-group" style={{ marginTop: "1rem" }}>
              <div className={styles.codeHeader}>
                <label className="form-field-label" style={{ margin: 0 }}>
                  Conteúdo de <code>.github/workflows/build.yml</code>:
                </label>
                <button
                  type="button"
                  onClick={() => copiarTexto(yamlContent, "yaml-workflow")}
                  disabled={!yamlContent}
                  className={styles.chipButtonOutline}
                >
                  {copiadoKey === "yaml-workflow" ? <><Check size={14} /> Copiado</> : <><Copy size={14} /> Copiar YAML</>}
                </button>
              </div>
              <pre className={styles.codeBlock}>
                <code>{yamlContent || (carregandoConfig ? "Carregando chave SonarQube..." : "A API não retornou chave SonarQube.")}</code>
              </pre>
            </div>
          </section>

          <div className="form-actions-start">
            {onVoltar && <button type="button" onClick={handleVoltarClick} className="big-button-voltar">Voltar</button>}
            <button type="button" onClick={handlePularClick} className="big-button-voltar">Pular por agora</button>
            <button type="submit" className="big-button">Concluir</button>
          </div>
        </div>
      </form>
    </>
  );
}
