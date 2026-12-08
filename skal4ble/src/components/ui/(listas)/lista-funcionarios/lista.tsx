"use client";

import React from "react";
import Link from "next/link";
import styles from "./lista.module.css";
import { Usuario } from "@/src/@types/usuarioTypes/usuario";
import { InitialsAvatar } from "@/src/components/ui/avatar/InitialsAvatar";

type MemberItem = Usuario & {
  emailGithub?: string | null;
  emailGit?: string | null;
  nomeGithub?: string | null;
  canTeach?: boolean;
  aptoEnsinar?: boolean;
  aptoAEnsinar?: boolean;
  train?: string;
};

interface ListaFProps {
  members: MemberItem[];
  onSelectMember?: (member: MemberItem) => void;
  selectedMemberId?: Usuario["usuarioId"] | null;
  selectedMemberIds?: string[];
  onToggleMember?: (memberId: string) => void;
}

function obterTextoRelacionamento(valor: unknown): string {
  if (typeof valor === "string") {
    return valor.trim() || "Não definido";
  }

  if (valor && typeof valor === "object") {
    if ("nomeCargo" in valor) {
      return String(valor.nomeCargo || "Não definido");
    }

    if ("nomeAtuacao" in valor) {
      return String(valor.nomeAtuacao || "Não definido");
    }

    if ("nome" in valor) {
      return String(valor.nome || "Não definido");
    }
  }

  return "Não definido";
}

function obterAptidaoEnsinar(member: MemberItem): string {
  if (typeof member.train === "string" && member.train.trim()) {
    return member.train;
  }

  const apto =
    member.canTeach ??
    member.aptoEnsinar ??
    member.aptoAEnsinar;

  if (typeof apto === "boolean") {
    return apto ? "Sim" : "Não";
  }

  return "Não informado";
}

function obterEmailGithub(member: MemberItem): string {
  return (
    member.emailGithub ||
    member.emailGit ||
    member.emailPessoal ||
    "Não informado"
  );
}

function MemberAvatar({ member }: { member: MemberItem }) {
  return (
    <InitialsAvatar
      nome={member.nomeUsuario}
      seed={String(member.usuarioId || member.nomeUsuario || "default")}
      tamanho={48}
    />
  );
}

export const ListaF: React.FC<ListaFProps> = ({
  members,
  onSelectMember,
  selectedMemberId,
  selectedMemberIds,
  onToggleMember,
}) => {
  const isClickable = Boolean(onToggleMember || onSelectMember);

  const isMemberSelected = (memberId: string) => {
    if (Array.isArray(selectedMemberIds)) {
      return selectedMemberIds.includes(memberId);
    }

    return String(selectedMemberId ?? "") === String(memberId);
  };

  const handleCardClick = (member: MemberItem) => {
    if (onToggleMember) {
      onToggleMember(String(member.usuarioId));
    }

    onSelectMember?.(member);
  };

  return (
    <div className={styles.wrapper}>
      <div
        className={styles.headerGrid}
        style={{
          gridTemplateColumns:
            "minmax(13.125rem, 1.5fr) repeat(4, minmax(7.5rem, 1fr)) 5.5rem",
          minWidth: "53.125rem",
        }}
      >
        <span>Nome</span>
        <span>Cargo</span>
        <span>Atuação / Afinidade</span>
        <span>Email GitHub</span>
        <span>Aptidão p/ ensinar</span>
        <span />
      </div>

      <div className={styles.scrollContainer}>
        {members.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Nenhum funcionário encontrado.</p>
          </div>
        ) : (
          members.map((member) => {
            const memberId = String(member.usuarioId);
            const isSelected = isMemberSelected(memberId);

            const nomeCargo = obterTextoRelacionamento(member.cargo);
            const nomeAtuacao = obterTextoRelacionamento(member.atuacao);
            const emailGithub = obterEmailGithub(member);

            return (
              <article
                key={memberId}
                onClick={() => handleCardClick(member)}
                onKeyDown={(event) => {
                  if (
                    isClickable &&
                    (event.key === "Enter" || event.key === " ")
                  ) {
                    event.preventDefault();
                    handleCardClick(member);
                  }
                }}
                role={isClickable ? "button" : undefined}
                tabIndex={isClickable ? 0 : undefined}
                aria-pressed={isClickable ? isSelected : undefined}
                className={`${styles.rowCard} ${isSelected ? styles.selectedCard : ""
                  }`}
                style={{
                  cursor: isClickable ? "pointer" : "default",
                  gridTemplateColumns:
                    "minmax(13.125rem, 1.5fr) repeat(4, minmax(7.5rem, 1fr)) 5.5rem",
                  minWidth: "53.125rem",
                }}
              >
                <div className={styles.nameCell}>
                  <MemberAvatar member={member} />

                  <span className={styles.name}>
                    {member.nomeUsuario || "Sem nome"}
                  </span>
                </div>

                <span>{nomeCargo}</span>

                <span>{nomeAtuacao}</span>

                <span title={emailGithub}>
                  {emailGithub}
                </span>

                <span>{obterAptidaoEnsinar(member)}</span>

                <div
                  className={styles.cardActions}
                  onClick={(event) => event.stopPropagation()}
                  onKeyDown={(event) => event.stopPropagation()}
                >
                  <Link
                    href={`/DetalhesFuncionario/${memberId}`}
                    className={styles.actionIconBtn}
                    title="Detalhes do funcionário"
                    aria-label="Detalhes do funcionário"
                  >
                    <img src="/icon/IDetalhes.svg" alt="" />
                  </Link>

                  <Link
                    href={`/TrilhaFuncionario?usuarioId=${memberId}`}
                    className={styles.actionIconBtn}
                    title="Trilha de gameficação do funcionário"
                    aria-label="Trilha de gameficação do funcionário"
                  >
                    <img src="/icon/ITreinoW.svg" alt="" />
                  </Link>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};