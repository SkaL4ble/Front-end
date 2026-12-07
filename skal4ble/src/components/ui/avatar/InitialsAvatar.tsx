import React from "react";
import styles from "./InitialsAvatar.module.css";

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

export function getInitials(name?: string | null): string {
  if (!name?.trim()) return "?";

  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getAvatarColor(seed?: string | null): string {
  const text = seed || "default";
  let hash = 0;

  for (let i = 0; i < text.length; i += 1) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }

  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

interface InitialsAvatarProps {
  nome?: string | null;
  seed?: string | null;
  tamanho?: number;
  className?: string;
}

export const InitialsAvatar: React.FC<InitialsAvatarProps> = ({
  nome,
  seed,
  tamanho = 44,
  className,
}) => {
  const cor = getAvatarColor(seed || nome || "default");
  const rotulo = nome?.trim() || "funcionário";

  return (
    <span
      className={`${styles.avatar} ${className ?? ""}`}
      style={{
        width: tamanho,
        height: tamanho,
        fontSize: Math.max(0.75, tamanho * 0.34),
        backgroundColor: cor,
      }}
      role="img"
      aria-label={`Iniciais de ${rotulo}`}
    >
      {getInitials(nome)}
    </span>
  );
};
