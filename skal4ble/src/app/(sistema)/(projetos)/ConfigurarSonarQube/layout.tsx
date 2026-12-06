import type { ReactNode } from "react";

export const instant = false;

export default function ConfigurarSonarQubeLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
