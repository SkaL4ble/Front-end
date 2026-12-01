"use client";

import React from "react";
import {
  FolderKanban,
  CalendarClock,
  Link2,
  ChevronDown,
  Code2,
  Check,
  X,
  Search,
} from "lucide-react";
import CustomSelect from "@/src/components/ui/select/CustomSelect";
import { CustomDatePicker } from "@/src/components/ui/date/CustomDatePicker";
import styles from "./NP.module.css";
import { usePrimeiraEtapa } from "@/src/hooks/useNovoProjetoPrimeiraEtapa";

function GithubIcon({
  size = 18,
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

export default function CadastroProjetos() {
  const {
    nome,
    setNome,
    tipo,
    setTipo,
    status,
    setStatus,
    linkRepositorio,
    setLinkRepositorio,
    prazo,
    setPrazo,
    selectedTechs,
    selectedTechObjects,
    opcoesTipos,
    opcoesStatus,
    carregandoDados,
    multiselectRef,
    isTechOpen,
    setIsTechOpen,
    techSearch,
    setTechSearch,
    filteredTechs,
    toggleTech,
    removeTech,
    limparTechs,
    handleSubmit,
    handleVoltar,
  } = usePrimeiraEtapa();

  return (
    <>
      <header className={`header-form ${styles.formWrapperHeader}`}>
        <h1>Novo Projeto</h1>
      </header>

      <form
        onSubmit={handleSubmit}
        className={`container-25op form-card flex-1 panel-enter ${styles.formWrapper}`}
      >
        {/* Seção 1: Dados do Projeto */}
        <section className="form-section-card">
          <div className="form-section-header">
            <FolderKanban
              size={18}
              strokeWidth={2.3}
              className="form-section-icon"
            />
            <h3>Dados do Projeto</h3>
          </div>

          <div className="form-section-grid-2">
            <div className="form-group">
              <label htmlFor="nome" className="form-field-label">
                Nome <span className="required-mark">*</span>
              </label>
              <div className="input-with-icon">
                <FolderKanban
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />
                <input
                  id="nome"
                  type="text"
                  name="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="ex.: Sistema SkaL4ble"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="tipo" className="form-field-label">
                Tipo de Projeto <span className="required-mark">*</span>
              </label>
              <CustomSelect
                id="tipo"
                name="tipo"
                dropdownTitle={
                  carregandoDados ? "Carregando tipos..." : "Tipo de Projeto"
                }
                options={opcoesTipos}
                value={tipo}
                onChange={setTipo}
                required
              />
            </div>

            {/* Multiselect de Tecnologias */}
            <div className="form-group" style={{ gridColumn: "1 / -1" }}>
              <label
                id="tecnologias-label"
                className="form-field-label"
                onClick={() => setIsTechOpen((prev) => !prev)}
              >
                Tecnologias <span className="required-mark">*</span>
              </label>

              <div className="multiselect-wrapper" ref={multiselectRef}>
                <input
                  type="text"
                  name="tecnologias"
                  value={selectedTechs.join(", ")}
                  onChange={() => {}}
                  required
                  tabIndex={-1}
                  aria-hidden="true"
                  className="multiselect-hidden-validator"
                />

                <div
                  role="combobox"
                  aria-expanded={isTechOpen}
                  aria-labelledby="tecnologias-label"
                  tabIndex={0}
                  onClick={() => setIsTechOpen((prev) => !prev)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setIsTechOpen((prev) => !prev);
                    }
                  }}
                  className={`input-card multiselect-trigger ${
                    isTechOpen ? "is-open" : ""
                  }`}
                >
                  <div className="multiselect-values">
                    <Code2
                      size={16}
                      strokeWidth={2}
                      className="multiselect-leading-icon"
                    />

                    {selectedTechObjects.length === 0 ? (
                      <span className="multiselect-placeholder">
                        {carregandoDados
                          ? "Carregando tecnologias..."
                          : "Selecione as tecnologias (ex.: JavaScript, Python, Dockerfile...)"}
                      </span>
                    ) : (
                      <div className="multiselect-tags">
                        {selectedTechObjects.map((tech) => (
                          <span
                            key={tech.tecnologiaId}
                            className="multiselect-tag"
                          >
                            {tech.nomeTecnologia}
                            <button
                              type="button"
                              aria-label={`Remover ${tech.nomeTecnologia}`}
                              onClick={(e) => removeTech(tech.tecnologiaId, e)}
                              className="multiselect-tag-remove"
                            >
                              <X size={13} strokeWidth={2.6} />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="multiselect-right-indicators">
                    {selectedTechs.length > 0 && (
                      <span className="filter-badge">
                        {selectedTechs.length}
                      </span>
                    )}
                    <ChevronDown
                      size={17}
                      strokeWidth={2.4}
                      className={`multiselect-chevron ${isTechOpen ? "rotate" : ""}`}
                    />
                  </div>
                </div>

                {isTechOpen && (
                  <div className="multiselect-dropdown">
                    <div className="filters-dropdown-header">
                      <span>Selecionar Tecnologias</span>
                      {selectedTechs.length > 0 && (
                        <button
                          type="button"
                          onClick={limparTechs}
                          className="filters-clear-btn"
                        >
                          Limpar tudo
                        </button>
                      )}
                    </div>

                    <div className="multiselect-search-box">
                      <Search size={15} strokeWidth={2.3} />
                      <input
                        type="text"
                        value={techSearch}
                        onChange={(e) => setTechSearch(e.target.value)}
                        placeholder="Filtrar tecnologia..."
                        className="multiselect-search-input"
                        autoFocus
                      />
                      {techSearch && (
                        <button
                          type="button"
                          aria-label="Limpar busca"
                          onClick={() => setTechSearch("")}
                          className="multiselect-search-clear"
                        >
                          <X size={14} strokeWidth={2.4} />
                        </button>
                      )}
                    </div>

                    <div className="multiselect-options" role="listbox">
                      {filteredTechs.length === 0 ? (
                        <p className="multiselect-empty">
                          Nenhuma tecnologia encontrada
                        </p>
                      ) : (
                        filteredTechs.map((tech) => {
                          const isSelected = selectedTechs.includes(
                            tech.tecnologiaId
                          );
                          return (
                            <button
                              key={tech.tecnologiaId}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => toggleTech(tech.tecnologiaId)}
                              className={`multiselect-option ${
                                isSelected ? "selected" : ""
                              }`}
                            >
                              <span className="multiselect-checkbox">
                                {isSelected && (
                                  <Check size={12} strokeWidth={3} />
                                )}
                              </span>
                              <span>{tech.nomeTecnologia}</span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Seção 2: Cronograma e Status + Repositório */}
        <div className={`form-sections-row ${styles.equalRow}`}>
          <section className="form-section-card">
            <div className="form-section-header">
              <CalendarClock
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>Cronograma e Status</h3>
            </div>

            <div className="form-section-grid-2">
              <div className="form-group">
                <label htmlFor="prazo" className="form-field-label">
                  Prazo <span className="required-mark">*</span>
                </label>
                <CustomDatePicker
                  id="prazo"
                  name="prazo"
                  value={prazo}
                  onChange={setPrazo}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="status" className="form-field-label">
                  Status <span className="required-mark">*</span>
                </label>
                <CustomSelect
                  id="status"
                  name="status"
                  dropdownTitle={
                    carregandoDados
                      ? "Carregando status..."
                      : "Status do Projeto"
                  }
                  options={opcoesStatus}
                  value={status}
                  onChange={setStatus}
                  required
                />
              </div>
            </div>
          </section>

          <section className="form-section-card">
            <div className="form-section-header">
              <GithubIcon size={18} className="form-section-icon" />
              <h3>Repositório</h3>
            </div>

            <div className="form-group">
              <label htmlFor="linkRepositorio" className="form-field-label">
                Link do repositório
              </label>
              <div className="input-with-icon">
                <Link2
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />
                <input
                  id="linkRepositorio"
                  type="url"
                  name="linkRepositorio"
                  value={linkRepositorio}
                  onChange={(e) => setLinkRepositorio(e.target.value)}
                  placeholder="https://github.com/usuario/repositorio"
                  className="input-card has-icon"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Rodapé de Ações */}
        <div className="form-actions-start">
          <button
            type="button"
            onClick={handleVoltar}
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