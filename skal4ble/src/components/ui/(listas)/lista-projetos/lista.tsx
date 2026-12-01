"use client";

import React from "react";
import Link from "next/link";
import styles from "./lista.module.css";
import { Projeto } from "@/src/@types/projeto";

export type ProjectType = "Eficiência" | "Nivelamento";
export type ProjectStatus = "Em Andamento" | "Atrasado" | "Concluído";

interface ListaPProps {
  projects: Projeto[];
}

const getStatusUnderlineClass = (status?: string | null): string => {
  const normalized = (status ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

  if (normalized.includes("andamento")) {
    return styles.statusEmAndamento;
  }
  if (normalized.includes("concluid")) {
    return styles.statusConcluido;
  }
  if (normalized.includes("atrasad")) {
    return styles.statusAtrasado;
  }

  return styles.statusNeutro;
};

export const ListaP: React.FC<ListaPProps> = ({ projects }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.headerGrid}>
        <span>Nome</span>
        <span>Criação</span>
        <span>Prazo</span>
        <span>N° de Colaboradores</span>
        <span>Tipo</span>
        <span>Status</span>
        <span aria-hidden="true" />
      </div>

      <div className={styles.scrollContainer}>
        {projects.map((project) => {
          const criacaoLabel = project.dataCriacao || "N/A";
          const prazoLabel = project.prazo || "N/A";
          const statusClass = getStatusUnderlineClass(project.status);

          return (
            <div key={project.projetoId} className={styles.rowCard}>
              <strong className={styles.name}>{project.nome}</strong>
              <span>{criacaoLabel}</span>
              <span>{prazoLabel}</span>
              <span>{project.quantidadeColaboradores}</span>
              <span>{project.nomeTipo}</span>

              <span className={`${styles.statusBadge} ${statusClass}`}>
                {project.status || "N/A"}
              </span>

              <div className={styles.cardActions}>
                <Link
                  href={`/DetalhesProjeto?id=${encodeURIComponent(project.projetoId)}`}
                  className={styles.actionIconBtn}
                  title="Detalhes do projeto"
                  aria-label="Detalhes do projeto"
                >
                  <img src="/icon/IDetalhes.svg" alt="Detalhes" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};