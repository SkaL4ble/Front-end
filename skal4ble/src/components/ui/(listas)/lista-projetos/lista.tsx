
import React from "react";
import styles from "./lista.module.css";
import { ProjetoListagem } from "@/src/@types/projetoTypes/projeto";
import Link from "next/link";

export type ProjectType = "Eficiência" | "Nivelamento";
export type ProjectStatus = "Em Andamento" | "Atrasado" | "Concluído";

export interface Project {
  id: string;
  name: string;
  createdAt: string;
  deadline: string;
  collaboratorsCount: number;
  type: ProjectType;
  status: ProjectStatus;
}

interface ListaPProps {
  projects: ProjetoListagem[];
  onSelectProject?: (project: ProjetoListagem) => void;
  selectedProjectId?: string | null;
  page?: number;
  pageSize?: number;
  totalItems?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
}

export function ListaP({
  projects,
  onSelectProject,
  selectedProjectId,
  page = 1,
  pageSize = 10,
  totalItems = projects.length,
  totalPages = 1,
  onPageChange,
  onPageSizeChange,
}: ListaPProps) {
  const formatarData = (data: string | Date | null | undefined) => {
    if (!data) return "N/A";

    const dataFormatada = new Date(data);

    if (isNaN(dataFormatada.getTime())) return "N/A";

    return dataFormatada.toLocaleDateString("pt-BR");
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.headerGrid}>
        <span>Nome</span>
        <span>Criação</span>
        <span>Prazo</span>
        <span>N° de Colaboradores</span>
        <span>Tipo</span>
        <span>Status</span>
      </div>

      <div className={styles.scrollContainer}>
        {projects.length === 0 ? (
          <div className={styles.rowCard}>
            <span>Nenhum projeto encontrado.</span>
          </div>
        ) : (
          projects.map((project) => {
            const isSelected =
              selectedProjectId === project.projetoId;

            return (
              <div
                key={project.projetoId}
                onClick={() => onSelectProject?.(project)}
                className={`${styles.rowCard} ${
                  isSelected ? styles.selectedCard : ""
                }`}
                style={{
                  cursor: onSelectProject ? "pointer" : "default",
                }}
              >
                <strong className={styles.name}>
                  {project.nome || "Sem nome"}
                </strong>

                <span>
                  {formatarData(project.dataCriacao)}
                </span>

                <span>
                  {formatarData(project.prazo)}
                </span>

                <span>
                  {project.quantidadeColaboradores ?? 0}
                </span>

                <span>
                  {project.nomeTipo || "N/A"}
                </span>

                <span>
                  {project.status || "N/A"}
                </span>

                <div
                  className={styles.cardActions}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Detalhes do projeto */}
                  <Link
                    href={`/DetalhesProjeto/${project.projetoId}`}
                    className={styles.actionIconBtn}
                    title="Detalhes do projeto"
                    aria-label="Detalhes do projeto"
                  >
                    <img
                      src="/icon/IDetalhes.svg"
                      alt=""
                    />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>

      {onPageChange && onPageSizeChange && (
        <nav className={styles.pagination} aria-label="Paginação de projetos">
          <span className={styles.paginationSummary}>
            {totalItems === 0
              ? "Nenhum projeto"
              : `${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, totalItems)} de ${totalItems} projetos`}
          </span>

          <div className={styles.paginationActions}>
            <label className={styles.pageSizeLabel}>
              Itens por página
              <select
                value={pageSize}
                onChange={(event) => onPageSizeChange(Number(event.target.value))}
                aria-label="Itens por página"
              >
                {[10, 20, 50].map((size) => (
                  <option key={size} value={size}>{size}</option>
                ))}
              </select>
            </label>
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              aria-label="Página anterior"
            >
              Anterior
            </button>
            <span className={styles.pageIndicator} aria-live="polite">
              Página {page} de {Math.max(totalPages, 1)}
            </span>
            <button
              type="button"
              className={styles.pageButton}
              onClick={() => onPageChange(page + 1)}
              disabled={totalPages === 0 || page >= totalPages}
              aria-label="Próxima página"
            >
              Próxima
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
