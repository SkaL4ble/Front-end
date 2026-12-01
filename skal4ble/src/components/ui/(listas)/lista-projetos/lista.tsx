
import React from "react";
import styles from "./lista.module.css";
import { Projeto } from "@/src/@types/projeto";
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
  projects: Projeto[];
  onSelectProject?: (project: Projeto) => void;
  selectedProjectId?: string | null;
}

export function ListaP({
  projects,
  onSelectProject,
  selectedProjectId,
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

                  {/* Documentação do projeto */}
                  <Link
                    href={`/projetos/documentacao/${project.projetoId}`}
                    className={styles.actionIconBtn}
                    title="Documentação do projeto"
                    aria-label="Documentação do projeto"
                  >
                    <img
                      src="/icon/IDocumentacao.svg"
                      alt=""
                    />
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
