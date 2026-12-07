"use client";

import React from "react";
import { ListaF } from "@/src/components/ui/(listas)/lista-funcionarios/lista";
import {
  useNovoProjetoTerceiraEtapa,
  normalizeText,
} from "@/src/hooks/useNovoProjetoTerceiraEtapa";
import ConfigurarSonarQube from "@/src/app/(sistema)/(projetos)/ConfigurarSonarQube/page";

export default function TerceiraEtapa() {
  const {
    usuarios,
    cargos,
    atuacoes,
    membersForList,
    isLoading,
    isLoadingFilters,
    loadError,
    filtersRef,
    isFiltersOpen,
    setIsFiltersOpen,
    searchQuery,
    setSearchQuery,
    filters,
    activeFiltersCount,
    handleFilterChange,
    handleClearFilters,
    selectedMemberIds,
    handleToggleMember,
    isSubmitting,
    submitError,
    handleVoltarParaEtapa2,
    handleCadastrar,
    mostrarTelaSonar,
    projetoCriadoSonar,
    handleFinalizarFluxoPosCadastro,
    modoEdicao,
  } = useNovoProjetoTerceiraEtapa();

  if (mostrarTelaSonar) {
    return (
      <ConfigurarSonarQube
        projetoId={projetoCriadoSonar?.projetoId}
        projetoSonarId={projetoCriadoSonar?.projetoSonarId}
        projectKey={projetoCriadoSonar?.projectKey}
        sonarHostUrl={projetoCriadoSonar?.sonarHostUrl}
        onPular={handleFinalizarFluxoPosCadastro}
        onConcluir={handleFinalizarFluxoPosCadastro}
      />
    );
  }

  return (
    <>
      {/* Cabeçalho */}
      <header className="header-form">
        <h1>
          {modoEdicao
            ? "Atualização de Projeto — Equipe e Finalização"
            : "Cadastro de Projeto — Equipe e Finalização"}
        </h1>
      </header>

      {/* Pesquisa e filtros */}
      <div className="projetos-controls">
        {/* Pesquisa */}
        <div className="campo-form header-search">
          <img src="/icon/IPesquisa.svg" alt="" className="input-icon" />

          <input
            type="text"
            id="pesquisa"
            className="input"
            placeholder=" "
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <label htmlFor="pesquisa" className="label">
            Pesquise...
          </label>

          {searchQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => setSearchQuery("")}
              aria-label="Limpar pesquisa"
            >
              ×
            </button>
          )}
        </div>

        {/* Menu de filtros */}
        <div ref={filtersRef} className="filter-wrapper">
          <button
            type="button"
            className="filter-toggle-btn"
            onClick={() => setIsFiltersOpen((prev) => !prev)}
            aria-expanded={isFiltersOpen}
            aria-controls="menu-filtros-funcionarios"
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

            {activeFiltersCount > 0 && (
              <span className="filter-badge">{activeFiltersCount}</span>
            )}

            <img
              src="/icon/IDown.svg"
              alt=""
              className={`button-icon filter-chevron ${isFiltersOpen ? "open" : ""
                }`}
            />
          </button>

          {/* Conteúdo do menu */}
          {isFiltersOpen && (
            <div
              id="menu-filtros-funcionarios"
              className="filters-dropdown"
              role="region"
              aria-label="Filtros de funcionários"
            >
              <div className="filters-dropdown-header">
                <span>Filtrar por</span>

                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    className="filters-clear-btn"
                    onClick={handleClearFilters}
                  >
                    Limpar
                  </button>
                )}
              </div>

              {/* Filtro de atuação */}
              <div className="campo-select">
                <select
                  className="select"
                  value={filters.affinity}
                  onChange={(e) => handleFilterChange("affinity", e.target.value)}
                  disabled={isLoadingFilters}
                >
                  <option value="" disabled hidden>
                    {isLoadingFilters ? "Carregando atuações..." : "Atuação"}
                  </option>

                  <option value="nenhum">Nenhum</option>

                  {atuacoes.map((item) => (
                    <option key={item.atuacaoId} value={String(item.atuacaoId)}>
                      {item.nomeAtuacao}
                    </option>
                  ))}
                </select>

                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>

              {/* Filtro de cargo */}
              <div className="campo-select">
                <select
                  className="select"
                  value={filters.role}
                  onChange={(e) => handleFilterChange("role", e.target.value)}
                  disabled={isLoadingFilters}
                >
                  <option value="" disabled hidden>
                    {isLoadingFilters ? "Carregando cargos..." : "Cargo"}
                  </option>

                  <option value="nenhum">Nenhum</option>

                  {cargos.map((item) => (
                    <option key={item.cargoId} value={String(item.cargoId)}>
                      {item.nomeCargo}
                    </option>
                  ))}
                </select>

                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>

              {/* Filtro de aptidão para ensinar */}
              <div className="campo-select">
                <select
                  className="select"
                  value={filters.canTeach}
                  onChange={(e) =>
                    handleFilterChange("canTeach", e.target.value)
                  }
                >
                  <option value="" disabled hidden>
                    Apto a Ensinar
                  </option>

                  <option value="nenhum">Nenhum</option>
                  <option value="sim">Sim</option>
                  <option value="nao">Não</option>
                </select>

                <img src="/icon/IDown.svg" alt="" className="button-icon" />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lista de funcionários */}
      <section
        className="flex-1"
        style={{
          minHeight: 0,
          width: "100%",
          height: "100%",
          overflowY: "auto",
          scrollbarGutter: "stable",
          padding: "0.25rem 0.5rem 0.25rem 0.25rem",
        }}
      >
        {isLoading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
            }}
          >
            <p>Carregando funcionários...</p>
          </div>
        ) : loadError ? (
          <p role="alert" style={{ color: "#f87171" }}>
            {loadError}
          </p>
        ) : usuarios.length === 0 ? (
          <p>Nenhum funcionário foi encontrado.</p>
        ) : (
          <ListaF
            members={membersForList}
            selectedMemberIds={selectedMemberIds}
            onToggleMember={handleToggleMember}
          />
        )}
      </section>

      {/* Erro */}
      {submitError && (
        <p
          role="alert"
          style={{
            color: "#f87171",
            fontSize: "0.875rem",
            marginTop: "0.5rem",
          }}
        >
          {submitError}
        </p>
      )}

      {/* Botões de navegação */}
      <div className="form-actions">
        <button
          type="button"
          onClick={handleVoltarParaEtapa2}
          disabled={isSubmitting}
          className="big-button-voltar"
        >
          Voltar
        </button>

        <button
          type="button"
          onClick={handleCadastrar}
          disabled={isSubmitting}
          className="big-button"
        >
          {isSubmitting
            ? modoEdicao
              ? "Salvando..."
              : "Cadastrando..."
            : modoEdicao
              ? "Salvar alterações"
              : "Cadastrar"}
        </button>
      </div>
    </>
  );
}