
"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

import {
  FileText,
  Link2,
  Plus,
  Trash2,
  ExternalLink,
} from "lucide-react";

import {
  LinkDocumentacao,
  carregarDraftNovoProjeto,
  salvarDraftNovoProjeto,
} from "@/src/@types/novo-projeto-draft";

import styles from "@/src/app/(sistema)/(projetos)/NovoProjeto/NP.module.css";

interface Etapa2EscopoDetalhesProps {
  onVoltar?: () => void;
  onAvancar?: () => void;
}

function normalizarUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();

  if (!trimmed) return "";

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  return `https://${trimmed}`;
}

export default function Etapa2EscopoDetalhes({
  onVoltar,
  onAvancar,
}: Etapa2EscopoDetalhesProps) {

  const router = useRouter();

  const [descricao, setDescricao] = useState("");
  const [documentacoes, setDocumentacoes] = useState<LinkDocumentacao[]>([]);
  const [urlDoc, setUrlDoc] = useState("");
  const [erroDoc, setErroDoc] = useState("");

  // ==========================================
  // CARREGAR RASCUNHO
  // ==========================================

  useEffect(() => {
    const draft = carregarDraftNovoProjeto();

    setDescricao(draft.etapa2.descricao ?? "");
    setDocumentacoes(draft.etapa2.documentacoes ?? []);

    salvarDraftNovoProjeto({
      ...draft,
      etapaAtual: 2,
    });
  }, []);

  // ==========================================
  // SALVAR ETAPA 2
  // ==========================================

  const persistirEtapa2 = (
    novaDescricao: string,
    novasDocumentacoes: LinkDocumentacao[]
  ) => {
    const draft = carregarDraftNovoProjeto();

    salvarDraftNovoProjeto({
      ...draft,
      etapaAtual: 2,
      etapa2: {
        descricao: novaDescricao,
        documentacoes: novasDocumentacoes,
      },
    });
  };

  // ==========================================
  // ALTERAR DESCRIÇÃO
  // ==========================================

  const handleDescricaoChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const valor = e.target.value;

    setDescricao(valor);

    persistirEtapa2(valor, documentacoes);
  };

  // ==========================================
  // ADICIONAR DOCUMENTAÇÃO
  // ==========================================

  const handleAdicionarLink = () => {
    setErroDoc("");

    const urlNormalizada = normalizarUrl(urlDoc);

    if (!urlNormalizada) {
      setErroDoc("Informe o link da documentação.");
      return;
    }

    try {
      const urlValidada = new URL(urlNormalizada);

      if (
        urlValidada.protocol !== "http:" &&
        urlValidada.protocol !== "https:"
      ) {
        throw new Error("Protocolo inválido");
      }

    } catch {
      setErroDoc("Insira uma URL válida.");
      return;
    }

    const novoItem: LinkDocumentacao = {
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      url: urlNormalizada,
    };

    const atualizada = [...documentacoes, novoItem];

    setDocumentacoes(atualizada);

    persistirEtapa2(descricao, atualizada);

    setUrlDoc("");
  };

  // ==========================================
  // REMOVER DOCUMENTAÇÃO
  // ==========================================

  const handleRemoverLink = (id: string) => {
    const atualizada = documentacoes.filter(
      (item) => item.id !== id
    );

    setDocumentacoes(atualizada);

    persistirEtapa2(descricao, atualizada);
  };

  // ==========================================
  // VOLTAR
  // ==========================================

  const handleVoltarClick = () => {
    persistirEtapa2(descricao, documentacoes);

    if (onVoltar) {
      onVoltar();
      return;
    }

    router.push("/NovoProjeto/PrimeiraEtapa");
  };

  // ==========================================
  // AVANÇAR
  // ==========================================

  const handleAvancarClick = () => {

    if (!descricao.trim()) {
      return;
    }

    persistirEtapa2(descricao, documentacoes);

    if (onAvancar) {
      onAvancar();
      return;
    }

    router.push("/NovoProjeto/TerceiraEtapa");
  };

  // ==========================================
  // TELA
  // ==========================================

  return (
    <>
      <header className={`header-form ${styles.formWrapperHeader}`}>
        <h1>Novo Projeto - 2° Etapa</h1>
      </header>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAvancarClick();
        }}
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
            <label
              htmlFor="descricao"
              className="form-field-label"
            >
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

          <div
            className="form-group"
            style={{ marginTop: "1.25rem" }}
          >
            <label
              htmlFor="urlDoc"
              className="form-field-label"
            >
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
                Adicionar link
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
                <p className="multiselect-empty">
                  Nenhum link adicionado.
                </p>
              ) : (
                documentacoes.map((doc) => (
                  <div
                    key={doc.id}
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
                      {doc.url}
                    </span>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem",
                      }}
                    >
                      <a
                        href={doc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="multiselect-tag-remove"
                        aria-label={`Abrir ${doc.url}`}
                      >
                        <ExternalLink size={16} strokeWidth={2.2} />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleRemoverLink(doc.id)}
                        className="multiselect-tag-remove"
                        aria-label={`Remover ${doc.url}`}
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

          <button
            type="submit"
            className="big-button"
          >
            Avançar
          </button>
        </div>

      </form>
    </>
  );
}
