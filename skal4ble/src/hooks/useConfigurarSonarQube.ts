"use client";

import { useMemo, useState, useCallback } from "react";
import { api } from "@/src/services/api/api";

export type SonarWorkflowTipo = "Maven" | "JS/TS & Web" | ".NET";
export type SonarRunnerOS = "Linux" | "Windows" | "macOS";

interface UseConfigurarSonarQubeParams {
  projetoId?: number | string;
  projectKey?: string;
  sonarHostUrl?: string;
  workflowInicial?: SonarWorkflowTipo;
  onVoltar?: () => void;
  onConcluir?: (dados: {
    workflowTipo: SonarWorkflowTipo;
    os?: SonarRunnerOS;
    tokenGerado: boolean;
  }) => void;
}

const RUNNER_BY_OS: Record<SonarRunnerOS, string> = {
  Linux: "ubuntu-latest",
  Windows: "windows-latest",
  macOS: "macos-latest",
};

export function useConfigurarSonarQube({
  projetoId,
  projectKey = "SkaL4ble",
  sonarHostUrl = "http://localhost:9000",
  workflowInicial = "Maven",
  onVoltar,
  onConcluir,
}: UseConfigurarSonarQubeParams = {}) {
  const [workflowTipo, setWorkflowTipo] = useState<SonarWorkflowTipo>(workflowInicial);
  const [osSelecionado, setOsSelecionado] = useState<SonarRunnerOS>("Linux");

  const [tokenGerado, setTokenGerado] = useState<string | null>(null);
  const [gerandoToken, setGerandoToken] = useState(false);
  const [erroToken, setErroToken] = useState<string | null>(null);
  const [tokenConfirmado, setTokenConfirmado] = useState(false);

  const [copiadoKey, setCopiadoKey] = useState<string | null>(null);

  const sonarPropertiesContent = useMemo(
    () => `sonar.projectKey=${projectKey}`,
    [projectKey]
  );

  const yamlContent = useMemo(() => {
    const runnerJs = RUNNER_BY_OS[osSelecionado];

    if (workflowTipo === "Maven") {
      return `name: Build

on:
  push:
    branches:
      - develop

jobs:
  build:
    name: Build and analyze
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@34e114876b0b11c390a56381ad16ebd13914f8d5 # v4.3.1
        with:
          fetch-depth: 0 # Shallow clones should be disabled for a better relevancy of analysis
      - name: Set up JDK 21
        uses: actions/setup-java@c1e323688fd81a25caa38c78aa6df2d33d3e20d9 # v4.8.0
        with:
          java-version: 21
          distribution: 'zulu' # Alternative distribution options are available.
      - name: Cache SonarQube packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: ~/.sonar/cache
          key: \${{ runner.os }}-sonar
          restore-keys: \${{ runner.os }}-sonar
      - name: Cache Maven packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: ~/.m2
          key: \${{ runner.os }}-m2-\${{ hashFiles('**/pom.xml') }}
          restore-keys: \${{ runner.os }}-m2
      - name: Build and analyze
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}
        run: mvn -B verify org.sonarsource.scanner.maven:sonar-maven-plugin:sonar -Dsonar.projectKey=${projectKey}`;
    }

    if (workflowTipo === "JS/TS & Web") {
      return `name: Build

on:
  push:
    branches:
      - develop

jobs:
  build:
    name: Build and analyze
    runs-on: ${runnerJs}

    steps:
      - uses: actions/checkout@34e114876b0b11c390a56381ad16ebd13914f8d5 # v4.3.1
        with:
          fetch-depth: 0 # Shallow clones should be disabled for a better relevancy of analysis
      - name: Cache SonarQube packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: ~/.sonar/cache
          key: \${{ runner.os }}-sonar
          restore-keys: \${{ runner.os }}-sonar
      - name: SonarQube Scan
        uses: sonarsource/sonarqube-scan-action@v5
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}`;
    }

    return `name: Build

on:
  push:
    branches:
      - develop

jobs:
  build:
    name: Build and analyze
    runs-on: windows-latest

    steps:
      - uses: actions/checkout@34e114876b0b11c390a56381ad16ebd13914f8d5 # v4.3.1
        with:
          fetch-depth: 0 # Shallow clones should be disabled for a better relevancy of analysis
      - name: Set up JDK 21
        uses: actions/setup-java@c1e323688fd81a25caa38c78aa6df2d33d3e20d9 # v4.8.0
        with:
          java-version: 21
          distribution: 'zulu' # Alternative distribution options are available.
      - name: Cache SonarQube packages
        uses: actions/cache@0057852bfaa89a56745cba8c7296529d2fc39830 # v4.3.0
        with:
          path: \${{ runner.temp }}\\cache
          key: \${{ runner.os }}-sonar
          restore-keys: \${{ runner.os }}-sonar
      - name: Setup .NET Core SDK
        uses: actions/setup-dotnet@v4
      - name: Install SonarScanner for .NET
        run: dotnet tool install --global dotnet-sonarscanner
      - name: Build and analyze
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}
        run: |
          dotnet-sonarscanner begin /k:"${projectKey}" /d:sonar.host.url="\${{ secrets.SONAR_HOST_URL }}" /d:sonar.token="\${{ secrets.SONAR_TOKEN }}"
          dotnet build --no-incremental
          dotnet-sonarscanner end /d:sonar.token="\${{ secrets.SONAR_TOKEN }}"`;
  }, [workflowTipo, osSelecionado, projectKey]);

  const copiarTexto = useCallback(async (texto: string, chaveFeedback: string) => {
    try {
      await navigator.clipboard.writeText(texto);
      setCopiadoKey(chaveFeedback);
      setTimeout(() => {
        setCopiadoKey((atual) => (atual === chaveFeedback ? null : atual));
      }, 2000);
    } catch {
      setErroToken("Não foi possível copiar para a área de transferência.");
    }
  }, []);

  const handleGerarToken = useCallback(async () => {
    setErroToken(null);
    setGerandoToken(true);
    setTokenConfirmado(false);

    try {
      // Ajuste o endpoint exato se a rota do controller for diferente
      const { data } = await api.post(
        `SonarQube/projetos/${encodeURIComponent(projectKey)}/token`,
        projetoId ? { projetoId, projectKey } : { projectKey }
      );

      const tokenRecebido =
        data?.token ??
        data?.Token ??
        data?.value ??
        data?.Value ??
        (typeof data === "string" ? data : null);

      if (!tokenRecebido) {
        throw new Error("A API não retornou um token válido.");
      }

      setTokenGerado(tokenRecebido);
    } catch (error: unknown) {
      const mensagem =
        (error as { response?: { data?: { message?: string } }; message?: string })
          ?.response?.data?.message ||
        (error as Error)?.message ||
        "Erro ao gerar token do projeto no SonarQube.";
      setErroToken(mensagem);
    } finally {
      setGerandoToken(false);
    }
  }, [projectKey, projetoId]);

  const handleConfirmarToken = useCallback(() => {
    setTokenConfirmado(true);
    setTokenGerado(null);
  }, []);

  const handleDescartarTokenVisual = useCallback(() => {
    setTokenGerado(null);
    setTokenConfirmado(false);
  }, []);

  const handleVoltarClick = useCallback(() => {
    onVoltar?.();
  }, [onVoltar]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onConcluir?.({
        workflowTipo,
        os: workflowTipo === "JS/TS & Web" ? osSelecionado : undefined,
        tokenGerado: Boolean(tokenGerado || tokenConfirmado),
      });
    },
    [onConcluir, workflowTipo, osSelecionado, tokenGerado, tokenConfirmado]
  );

  return {
    projectKey,
    sonarHostUrl,
    workflowTipo,
    setWorkflowTipo,
    osSelecionado,
    setOsSelecionado,
    tokenGerado,
    setTokenGerado,
    gerandoToken,
    erroToken,
    tokenConfirmado,
    setTokenConfirmado,
    copiadoKey,
    sonarPropertiesContent,
    yamlContent,
    copiarTexto,
    handleGerarToken,
    handleConfirmarToken,
    handleDescartarTokenVisual,
    handleVoltarClick,
    handleSubmit,
  };
}