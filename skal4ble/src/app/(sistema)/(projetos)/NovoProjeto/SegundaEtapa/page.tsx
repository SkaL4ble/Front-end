"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import {
  FileText,
  Link2,
  Plus,
  Trash2,
  ExternalLink,
} from "lucide-react";
import { useNovoProjetoSegundaEtapa } from "@/src/hooks/useNovoProjetoSegundaEtapa";
import styles from "@/src/app/(sistema)/(projetos)/NovoProjeto/NP.module.css";

interface Etapa2EscopoDetalhesProps {
  onVoltar?: () => void;
  onAvancar?: () => void;
}

export default function Etapa2EscopoDetalhes({
  onVoltar,
  onAvancar,
}: Etapa2EscopoDetalhesProps) {
  const searchParams = useSearchParams();
  const modoEdicao = Boolean(searchParams.get("id"));

  const {
    descricao,
    documentacoes,
    urlDoc,
    setUrlDoc,
    erroDoc,
    handleDescricaoChange,
    handleAdicionarLink,
    handleRemoverLink,
    handleVoltarClick,
    handleSubmit,
  } = useNovoProjetoSegundaEtapa({ onVoltar, onAvancar });

  return (
    <>
      <header className={`header-form ${styles.formWrapperHeader}`}>
        <h1>
          {modoEdicao
            ? "Atualizar Projeto - 2° Etapa"
            : "Novo Projeto - 2° Etapa"}
        </h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className={`container-25op form-card flex-1 panel-enter ${styles.formWrapper}`}
      >
        <section className="form-section-card">
          <div className="form-section-header">
            <FileText
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />
            <h3>Escopo e Detalhes</h3>
          </div>

          <div className="form-group">
            <label htmlFor="descricao" className="form-field-label">
              Descrição <span className="required-mark">*</span>
            </label>

            <textarea
              id="descricao"
              name="descricao"
              rows={6}
              value={descricao}
              onChange={handleDescricaoChange}
              placeholder="Descreva detalhadamente o objetivo do projeto, contexto, requisitos técnicos e entregas esperadas..."
              className="input-card textarea-card"
              required
            />
          </div>

          <div className="form-group" style={{ marginTop: "1.25rem" }}>
            <label htmlFor="urlDoc" className="form-field-label">
              Links de documentação
            </label>

            <div className="input-with-icon">
              <Link2
                size={16}
                strokeWidth={2}
                className="input-leading-icon"
              />

              <input
                id="urlDoc"
                type="url"
                value={urlDoc}
                onChange={(e) => setUrlDoc(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAdicionarLink();
                  }
                }}
                placeholder="https://..."
                className="input-card has-icon"
              />
            </div>

            {erroDoc && (
              <p
                role="alert"
                style={{
                  color: "#f87171",
                  fontSize: "0.875rem",
                  marginTop: "0.5rem",
                }}
              >
                {erroDoc}
              </p>
            )}

            <div style={{ marginTop: "0.75rem" }}>
              <button
                type="button"
                onClick={handleAdicionarLink}
                className="big-button-voltar"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                }}
              >
                <Plus size={16} strokeWidth={2.4} />
                Adicionar Link
              </button>
            </div>

            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.5rem",
              }}
            >
              {documentacoes.length === 0 ? (
                <p className="multiselect-empty">Nenhum link adicionado.</p>
              ) : (
                documentacoes.map((doc) => (
                  <div
                    key={doc.documentacaoId}
                    className="input-card"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "0.75rem",
                      padding: "0.65rem 1rem",
                    }}
                  >
                    <span
                      style={{
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        flex: 1,
                      }}
                    >
                      {doc.documentacao}
                    </span>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <a
                        href={doc.documentacao}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="multiselect-tag-remove"
                        aria-label={`Abrir ${doc.documentacao}`}
                      >
                        <ExternalLink size={16} strokeWidth={2.2} />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleRemoverLink(doc.documentacaoId)}
                        className="multiselect-tag-remove"
                        aria-label={`Remover ${doc.documentacao}`}
                      >
                        <Trash2 size={16} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Navegação */}
        <div className="form-actions-start">
          <button
            type="button"
            onClick={handleVoltarClick}
            className="big-button-voltar"
          >
            Voltar
          </button>

          <button type="submit" className="big-button">
            Avançar
          </button>
        </div>
      </form>
    </>
  );
}