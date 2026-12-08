"use client";

import { ListaF } from "@/src/components/ui/(listas)/lista-funcionarios/lista";
import FilterMenu from "@/src/components/ui/filter/FilterMenu";
import { ApiStatusState } from "@/src/components/ui/api-status/ApiStatusState";
import { useListagemFuncionarios } from "@/src/hooks/funcionarioHooks/useListagemFuncionarios";

export default function ListagemFuncionarios() {
  const {
    filteredMembers,
    isLoading,
    loadError,
    recarregar,
    searchQuery,
    setSearchQuery,
    filters,
    filterFields,
    handleFilterChange,
    handleClearFilters,
  } = useListagemFuncionarios();

  return (
    <>
      <header className="header-projetos">
        <h1>Lista de Funcionários</h1>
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
          id="menu-filtros-funcionarios"
          ariaLabel="Filtros de funcionários"
          fields={filterFields}
          values={filters}
          onChange={handleFilterChange}
          onClear={handleClearFilters}
        />
      </div>

      <section
        className="row flex-1"
        style={{
          minHeight: 0,
          alignItems: "stretch",
          gap: "2rem",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 0,
            width: "100%",
            height: "95%",
          }}
        >
          <ApiStatusState
            loading={isLoading}
            error={loadError}
            loadingText="Carregando funcionários"
            onRetry={recarregar}
          />

          {!isLoading && !loadError && <ListaF members={filteredMembers} />}
        </div>

        <div style={{ height: "95%" }}>
          <div
            key="overview"
            className="panel-enter"
            style={{
              height: "100%",
            }}
          />
        </div>
      </section>
    </>
  );
}