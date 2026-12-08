"use client";

import React from "react";
import { ListaP } from "@/src/components/ui/(listas)/lista-projetos/lista";
import FilterMenu from "@/src/components/ui/filter/FilterMenu";
import { ApiStatusState } from "@/src/components/ui/api-status/ApiStatusState";
import { useListagemProjetos } from "@/src/hooks/projetoHooks/useListagemProjeto";

export default function ListagemProjetos() {
  const {
    searchQuery,
    setSearchQuery,
    filters,
    filterFields,
    filteredProjects,
    loading,
    error,
    fetchProjects,
    handleFilterChange,
    handleClearFilters,
  } = useListagemProjetos();

  return (
    <>
      <header className="header-projetos">
        <h1>Lista de Projetos</h1>
      </header>

      <div className="projetos-controls">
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
        </div>

        <FilterMenu
          id="menu-filtros-projetos"
          ariaLabel="Filtros de projetos"
          fields={filterFields}
          values={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />
      </div>

      <section
        className="row flex-1"
        style={{ minHeight: 0, alignItems: "stretch" }}
      >
        <div style={{ flex: 1, minWidth: 0, height: "95%" }}>
          <ApiStatusState
            loading={loading}
            error={error}
            loadingText="Carregando projetos"
            onRetry={fetchProjects}
          />

          {!loading && !error && <ListaP projects={filteredProjects} />}
        </div>
      </section>
    </>
  );
}