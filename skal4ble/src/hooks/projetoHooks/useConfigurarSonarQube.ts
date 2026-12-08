"use client";

import { useState, useCallback, useEffect, useMemo } from "react";
import { api } from "@/src/services/api/api";
import { sonarQubeFrontService } from "@/src/services/projetoService/sonarQubeService";
import {
  SonarRunnerOS,
  SonarWorkflowTipo,
  UseConfigurarSonarQubeParams,
} from "@/src/@types/projetoTypes/sonarqube";

export type { SonarRunnerOS, SonarWorkflowTipo };

const RUNNER_BY_OS: Record<SonarRunnerOS, string> = {
  Linux: "ubuntu-latest",
  Windows: "windows-latest",
  macOS: "macos-latest",
};

export function useConfigurarSonarQube({
  projetoId: projetoIdInicial,
  workflowInicial = "Maven",
  onVoltar,
  onConcluir,
  onPular,
}: UseConfigurarSonarQubeParams = {}) {
  const projetoId = projetoIdInicial != null ? String(projetoIdInicial) : undefined;
  const [projectKey, setProjectKey] = useState("");
  const [sonarHostUrl, setSonarHostUrl] = useState("");
  const [workflowTipo, setWorkflowTipo] = useState<SonarWorkflowTipo>(workflowInicial);
  const [osSelecionado, setOsSelecionado] = useState<SonarRunnerOS>("Linux");

  const [tokenGerado, setTokenGerado] = useState<string | null>(null);
  const [gerandoToken, setGerandoToken] = useState(false);
  const [carregandoConfig, setCarregandoConfig] = useState(false);
  const [erroConfiguracao, setErroConfiguracao] = useState<string | null>(null);
  const [erroToken, setErroToken] = useState<string | null>(null);
  const [tokenConfirmado, setTokenConfirmado] = useState(false);
  const [copiadoKey, setCopiadoKey] = useState<string | null>(null);

  useEffect(() => {
    let ativo = true;

    async function carregarConfiguracao() {
      if (!projetoId) {
        setErroConfiguracao("O projetoId não foi informado.");
        setCarregandoConfig(false);
        return;
      }

      setCarregandoConfig(true);
      setErroConfiguracao(null);
      try {
        const cfg = await sonarQubeFrontService.obterConfiguracao(projetoId);
        if (!ativo) return;

        setProjectKey(cfg.chaveSonar ?? "");
        setSonarHostUrl(cfg.urlSonarQube ?? "");
      } catch (error: unknown) {
        const erro = error as { message?: string };
        if (ativo) {
          setErroConfiguracao(
            erro.message || "Não foi possível obter a configuração do SonarQube."
          );
        }
      } finally {
        if (ativo) setCarregandoConfig(false);
      }
    }

    carregarConfiguracao();
    return () => {
      ativo = false;
    };
  }, [projetoId]);

  const sonarPropertiesContent = useMemo(
    () => (projectKey ? `sonar.projectKey=${projectKey}` : ""),
    [projectKey]
  );

  const yamlContent = useMemo(() => {
    if (!projectKey) return "";
    const runner = RUNNER_BY_OS[osSelecionado];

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
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: Set up JDK 21
        uses: actions/setup-java@v6
        with:
          java-version: 21
          distribution: zulu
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
    runs-on: ${runner}

    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0
      - name: SonarQube Scan
        uses: SonarSource/sonarqube-scan-action@v6
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}
        with:
          args: >
            -Dsonar.projectKey=${projectKey}`;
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
      - uses: actions/checkout@v6
        with:
          fetch-depth: 0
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
      if (!projetoId) throw new Error("O projetoId não foi informado.");

      const { data } = await api.get(
        `SonarQube/projetos/${encodeURIComponent(projetoId)}/token`
      );
      const tokenRecebido =
        data?.token ??
        data?.Token ??
        data?.value ??
        data?.Value ??
        (typeof data === "string" ? data : null);

      if (!tokenRecebido) throw new Error("A API não retornou o token do projeto.");
      setTokenGerado(String(tokenRecebido));
    } catch (error: unknown) {
      const apiErr = error as {
        response?: { data?: { message?: string; Message?: string } | string };
        message?: string;
      };
      const msgApi =
        typeof apiErr?.response?.data === "string"
          ? apiErr.response.data
          : apiErr?.response?.data?.message || apiErr?.response?.data?.Message;
      setErroToken(msgApi || apiErr?.message || "Erro ao obter token do SonarQube.");
    } finally {
      setGerandoToken(false);
    }
  }, [projetoId]);

  const handleConfirmarToken = useCallback(() => {
    setTokenConfirmado(true);
    setTokenGerado(null);
  }, []);

  const handleDescartarTokenVisual = useCallback(() => {
    setTokenGerado(null);
    setTokenConfirmado(false);
  }, []);

  const handleVoltarClick = useCallback(() => onVoltar?.(), [onVoltar]);

  const handlePularClick = useCallback(() => {
    if (onPular) {
      onPular();
      return;
    }
    onConcluir?.({
      workflowTipo,
      os: workflowTipo === "JS/TS & Web" ? osSelecionado : undefined,
      tokenGerado: Boolean(tokenGerado || tokenConfirmado),
      pulado: true,
    });
  }, [onPular, onConcluir, workflowTipo, osSelecionado, tokenGerado, tokenConfirmado]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      onConcluir?.({
        workflowTipo,
        os: workflowTipo === "JS/TS & Web" ? osSelecionado : undefined,
        tokenGerado: Boolean(tokenGerado || tokenConfirmado),
        pulado: false,
      });
    },
    [onConcluir, workflowTipo, osSelecionado, tokenGerado, tokenConfirmado]
  );

  return {
    projetoId,
    projectKey,
    sonarHostUrl,
    workflowTipo,
    setWorkflowTipo,
    osSelecionado,
    setOsSelecionado,
    tokenGerado,
    gerandoToken,
    carregandoConfig,
    erroConfiguracao,
    erroToken,
    tokenConfirmado,
    copiadoKey,
    sonarPropertiesContent,
    yamlContent,
    copiarTexto,
    handleGerarToken,
    handleConfirmarToken,
    handleDescartarTokenVisual,
    handleVoltarClick,
    handlePularClick,
    handleSubmit,
  };
}
