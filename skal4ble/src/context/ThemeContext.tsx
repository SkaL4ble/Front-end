"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: ThemeMode;
  highContrast: boolean;
  setTheme: (theme: ThemeMode) => void;
  setHighContrast: (enabled: boolean) => void;
  resetPreferences: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_KEY = "skal4ble.theme";
const CONTRAST_KEY = "skal4ble.contrast";

function aplicarNoDocumento(theme: ThemeMode, highContrast: boolean) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-contrast", highContrast ? "high" : "normal");
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [highContrast, setHighContrastState] = useState(false);

  // Aplica o que foi salvo antes de qualquer interação (o script do layout
  // já evita o flash na primeira pintura; aqui mantemos o React em sincronia).
  useEffect(() => {
    let temaSalvo: ThemeMode = "light";
    let contrasteSalvo = false;

    try {
      temaSalvo = localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
      contrasteSalvo = localStorage.getItem(CONTRAST_KEY) === "high";
    } catch {
      // localStorage indisponível: mantém padrões
    }

    setThemeState(temaSalvo);
    setHighContrastState(contrasteSalvo);
    aplicarNoDocumento(temaSalvo, contrasteSalvo);
  }, []);

  const setTheme = useCallback((novoTema: ThemeMode) => {
    setThemeState(novoTema);

    try {
      localStorage.setItem(THEME_KEY, novoTema);
    } catch {
      // preferência só não é persistida
    }

    aplicarNoDocumento(novoTema, highContrast);
  }, [highContrast]);

  const setHighContrast = useCallback((ativo: boolean) => {
    setHighContrastState(ativo);

    try {
      localStorage.setItem(CONTRAST_KEY, ativo ? "high" : "normal");
    } catch {
      // preferência só não é persistida
    }

    aplicarNoDocumento(theme, ativo);
  }, [theme]);

  const resetPreferences = useCallback(() => {
    setThemeState("light");
    setHighContrastState(false);

    try {
      localStorage.removeItem(THEME_KEY);
      localStorage.removeItem(CONTRAST_KEY);
    } catch {
      // preferência só não é persistida
    }

    aplicarNoDocumento("light", false);
  }, []);

  return (
    <ThemeContext.Provider
      value={{ theme, highContrast, setTheme, setHighContrast, resetPreferences }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const contexto = useContext(ThemeContext);

  if (!contexto) {
    throw new Error("useTheme deve ser usado dentro de ThemeProvider");
  }

  return contexto;
}
