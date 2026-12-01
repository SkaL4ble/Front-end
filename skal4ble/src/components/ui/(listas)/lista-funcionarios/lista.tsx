
"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./lista.module.css";
import { Usuario } from "@/src/@types/usuario";

type MemberItem = Usuario & {
  avatarUrl?: string | null;
  fotoPerfil?: string | null;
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

const AVATAR_COLORS = [
  "#5E35B1",
  "#1E88E5",
  "#00897B",
  "#D81B60",
  "#8E24AA",
  "#3949AB",
  "#039BE5",
  "#6D4C41",
];

function getInitials(name?: string | null): string {
  if (!name?.trim()) return "?";

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getAvatarColor(seed?: string | null): string {
  const text = seed || "default";
  let hash = 0;

  for (let i = 0; i < text.length; i += 1) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }

  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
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
  const [imgError, setImgError] = useState(false);

  const imagem =
    member.avatarUrl ||
    member.fotoPerfil ||
    member.imagem ||
    "";

  if (imagem.trim() && !imgError) {
    return (
      <img
        src={imagem}
        alt={`Foto de ${member.nomeUsuario || "funcionário"}`}
        className={styles.avatar}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <span
      className={`${styles.avatar} ${styles.avatarInitials}`}
      style={{
        backgroundColor: getAvatarColor(
          String(member.usuarioId || member.nomeUsuario || "default")
        ),
      }}
      aria-label={`Iniciais de ${member.nomeUsuario || "funcionário"}`}
    >
      {getInitials(member.nomeUsuario)}
    </span>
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

  // Compatibilidade com seleção simples e múltipla.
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
            "minmax(210px, 1.5fr) repeat(4, minmax(120px, 1fr)) 88px",
          minWidth: "850px",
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
                className={`${styles.rowCard} ${
                  isSelected ? styles.selectedCard : ""
                }`}
                style={{
                  cursor: isClickable ? "pointer" : "default",
                  gridTemplateColumns:
                    "minmax(210px, 1.5fr) repeat(4, minmax(120px, 1fr)) 88px",
                  minWidth: "850px",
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
                    href={`/funcionarios/editar/${memberId}`}
                    className={styles.actionIconBtn}
                    title="Editar funcionário"
                    aria-label="Editar funcionário"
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
