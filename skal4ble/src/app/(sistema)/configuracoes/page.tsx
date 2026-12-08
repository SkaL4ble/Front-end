"use client";

import React from "react";
import { Accessibility, RotateCcw } from "lucide-react";
import { useTheme } from "@/src/context/ThemeContext";
import styles from "./configuracoes.module.css";

export default function ConfiguracoesPage() {
  const { highContrast, setHighContrast, resetPreferences } = useTheme();

  return (
    <>
      <header className="header-form">
        <h1>Configurações</h1>
      </header>

      <div className={styles.content}>
        <section className="form-section-card">
          <div className="form-section-header">
            <Accessibility
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />
            <h3>Acessibilidade</h3>
          </div>

          <div className={styles.toggleRow}>
            <div className={styles.toggleInfo}>
              <span className={styles.toggleTitulo}>Alto contraste</span>
              <span className={styles.toggleDescricao}>
                Reforça bordas, remove transparências e aumenta o contraste
                entre textos e fundos em todas as telas.
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={highContrast}
              aria-label="Ativar ou desativar alto contraste"
              className={`${styles.switch} ${
                highContrast ? styles.switchAtivo : ""
              }`}
              onClick={() => setHighContrast(!highContrast)}
            >
              <span className={styles.switchThumb} />
            </button>
          </div>
        </section>

        <section className="form-section-card">
          <div className="form-section-header">
            <RotateCcw
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />
            <h3>Restaurar preferências</h3>
          </div>

          <p className={styles.hint}>
            Volta ao tema claro com contraste padrão e remove as preferências
            salvas neste navegador.
          </p>

          <button
            type="button"
            className="big-button-voltar"
            onClick={resetPreferences}
            style={{ width: "fit-content" }}
          >
            <RotateCcw size={16} strokeWidth={2.2} />
            Restaurar padrão
          </button>
        </section>
      </div>
    </>
  );
}
