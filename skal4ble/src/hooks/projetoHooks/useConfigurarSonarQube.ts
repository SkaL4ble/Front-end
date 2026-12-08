"use client";

import { useMemo, useState, useCallback, useEffect, useRef } from "react";
import { api } from "@/src/services/api/api";
import { projetoService } from "@/src/services/projetoService/projetoService";

export type SonarWorkflowTipo = "Maven" | "JS/TS & Web" | ".NET";
export type SonarRunnerOS = "Linux" | "Windows" | "macOS";

export interface SecretGithubItem {
  nome: string;
  descricao?: string;
  valor?: string | null;
}

export interface ConfiguracaoSonarApi {
  projetoSonarId: string;
  chaveSonar: string;
  tokenSonar: string;
  urlSonarQube: string;
  branch?: string;
  caminhoArquivo?: string;
  conteudoYaml?: string;
  secretsGithub?: SecretGithubItem[];
}

export interface WorkflowSonarApi {
  workflowId: number;
  nome: string;
}

export interface ResultadoConfiguracaoSonar {
  workflowTipo: SonarWorkflowTipo;
  os?: SonarRunnerOS;
  tokenGerado: boolean;
  pulado?: boolean;
}

interface UseConfigurarSonarQubeParams {
  projetoSonarId?: string;
  projetoId?: number | string;
  projectKey?: string;
  sonarHostUrl?: string;
  workflowInicial?: SonarWorkflowTipo;
  onVoltar?: () => void;
  onConcluir?: (dados: ResultadoConfiguracaoSonar) => void;
  onPular?: () => void;
}

const RUNNER_BY_OS: Record<SonarRunnerOS, string> = {
  Linux: "ubuntu-latest",
  Windows: "windows-latest",
  macOS: "macos-latest",
};

const WORKFLOW_PERMITIDOS: SonarWorkflowTipo[] = [
  "Maven",
  "JS/TS & Web",
  ".NET",
];

function normalizarComparacao(valor?: string | null): string {
  return (valor ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function normalizarWorkflow(nome?: string): SonarWorkflowTipo | null {
  if (!nome) return null;
  const limpo = nome.trim().toLowerCase();
  if (limpo.includes("maven")) return "Maven";
  if (limpo.includes("js") || limpo.includes("ts") || limpo.includes("web")) {
    return "JS/TS & Web";
  }
  if (
    limpo.includes("net") ||
    limpo.includes("dotnet") ||
    limpo.includes(".net")
  ) {
    return ".NET";
  }
  return null;
}

function extrairSonarInfoDeObjeto(obj: any): {
  sonarId?: string;
  chaveSonar?: string;
  urlSonar?: string;
} {
  if (!obj || typeof obj !== "object") return {};

  const sonarId =
    obj?.projetoSonarId ??
    obj?.ProjetoSonarId ??
    obj?.sonar?.projetoSonarId ??
    obj?.sonar?.ProjetoSonarId ??
    obj?.projetoSonar?.projetoSonarId ??
    obj?.projetoSonar?.ProjetoSonarId;

  const chaveSonar =
    obj?.chaveSonar ??
    obj?.ChaveSonar ??
    obj?.projectKey ??
    obj?.sonar?.chaveSonar ??
    obj?.sonar?.ChaveSonar ??
    obj?.projetoSonar?.chaveSonar;

  const urlSonar =
    obj?.urlSonarQube ??
    obj?.UrlSonarQube ??
    obj?.sonar?.urlSonarQube ??
    obj?.sonar?.UrlSonarQube;

  return {
    sonarId: sonarId ? String(sonarId) : undefined,
    chaveSonar: chaveSonar ? String(chaveSonar) : undefined,
    urlSonar: urlSonar ? String(urlSonar) : undefined,
  };
}

export function useConfigurarSonarQube({
  projetoSonarId: projetoSonarIdInicial,
  projetoId,
  projectKey: projectKeyInicial = "SkaL4ble",
  sonarHostUrl: sonarHostInicial = "http://localhost:9000",
  workflowInicial = "Maven",
  onVoltar,
  onConcluir,
  onPular,
}: UseConfigurarSonarQubeParams = {}) {
  const [resolvedSonarId, setResolvedSonarId] = useState<string | undefined>(
    projetoSonarIdInicial
  );
  const [projectKey, setProjectKey] = useState(projectKeyInicial);
  const [sonarHostUrl, setSonarHostUrl] = useState(sonarHostInicial);
  const [workflowTipo, setWorkflowTipo] =
    useState<SonarWorkflowTipo>(workflowInicial);
  const [osSelecionado, setOsSelecionado] = useState<SonarRunnerOS>("Linux");

  const [workflowsDisponiveis, setWorkflowsDisponiveis] = useState<
    WorkflowSonarApi[]
  >([]);
  const [caminhoArquivoYaml, setCaminhoArquivoYaml] = useState(
    ".github/workflows/build.yml"
  );
  const [yamlDaApi, setYamlDaApi] = useState<string | null>(null);
  const [secretsDaApi, setSecretsDaApi] = useState<SecretGithubItem[]>([]);

  const [tokenGerado, setTokenGerado] = useState<string | null>(null);
  const [gerandoToken, setGerandoToken] = useState(false);
  const [carregandoConfig, setCarregandoConfig] = useState(false);
  const [erroToken, setErroToken] = useState<string | null>(null);
  const [tokenConfirmado, setTokenConfirmado] = useState(false);

  const [copiadoKey, setCopiadoKey] = useState<string | null>(null);

  // Refs com o valor mais recente: mantêm o callback de resolução estável,
  // evitando que o efeito abaixo seja reexecutado a cada setState.
  const resolvedSonarIdRef = useRef(resolvedSonarId);
  const projectKeyRef = useRef(projectKey);
  resolvedSonarIdRef.current = resolvedSonarId;
  projectKeyRef.current = projectKey;

  useEffect(() => {
    if (projetoSonarIdInicial) {
      setResolvedSonarId(projetoSonarIdInicial);
    }
  }, [projetoSonarIdInicial]);

  // Tenta resolver projetoSonarId (e dados vinculados) a partir do projetoId ou da listagem de projetos
  const resolverProjetoSonarId = useCallback(async (): Promise<
    string | undefined
  > => {
    if (resolvedSonarIdRef.current) {
      return resolvedSonarIdRef.current;
    }

    // 1. Se tivermos projetoId, tenta buscar diretamente em Projeto/{id}
    if (projetoId) {
      try {
        const { data } = await api.get(
          `Projeto/${encodeURIComponent(String(projetoId))}`
        );
        const info = extrairSonarInfoDeObjeto(data?.data ?? data);
        if (info.chaveSonar) setProjectKey(info.chaveSonar);
        if (info.urlSonar) setSonarHostUrl(info.urlSonar);
        if (info.sonarId) {
          setResolvedSonarId(info.sonarId);
          return info.sonarId;
        }
      } catch {
        // Segue para fallback na listagem de projetos
      }
    }

    // 2. Fallback pela listagem de projetos (mesmo padrão usado na consulta de projetos)
    try {
      const listaProjetos = await projetoService.ListarProjetos();
      if (Array.isArray(listaProjetos) && listaProjetos.length > 0) {
        const alvoId = projetoId ? String(projetoId) : "";
        const alvoChave = normalizarComparacao(projectKeyRef.current);

        const encontrado = [...listaProjetos].reverse().find((p: any) => {
          const pId = String(p?.projetoId ?? p?.ProjetoId ?? p?.id ?? "");
          if (alvoId && pId === alvoId) return true;

          const pNome = normalizarComparacao(p?.nome ?? p?.Nome);
          const pChave = normalizarComparacao(
            p?.chaveSonar ?? p?.ChaveSonar ?? p?.projectKey
          );
          return Boolean(
            alvoChave && (pChave === alvoChave || pNome === alvoChave)
          );
        });

        if (encontrado) {
          const info = extrairSonarInfoDeObjeto(encontrado);
          if (info.chaveSonar) setProjectKey(info.chaveSonar);
          if (info.urlSonar) setSonarHostUrl(info.urlSonar);
          if (info.sonarId) {
            setResolvedSonarId(info.sonarId);
            return info.sonarId;
          }
        }
      }
    } catch {
      // Não lança aqui; o chamador decide a mensagem de diagnóstico
    }

    return undefined;
  }, [projetoId]);

  // Carrega workflows permitidos e configuração inicial do projeto SonarQube quando houver ID
  useEffect(() => {
    let ativo = true;

    async function carregarDadosIniciais() {
      setCarregandoConfig(true);
      try {
        const resWorkflows = await api.get("SonarQube/workflows");
        const listaWf = Array.isArray(resWorkflows.data)
          ? (resWorkflows.data as WorkflowSonarApi[])
          : [];

        if (ativo && listaWf.length > 0) {
          const filtrados = listaWf.filter(
            (w) => normalizarWorkflow(w.nome) !== null
          );
          setWorkflowsDisponiveis(filtrados.length > 0 ? filtrados : listaWf);
        }

        const sonarIdAtual = ativo ? await resolverProjetoSonarId() : undefined;

        if (ativo && sonarIdAtual) {
          const resConfig = await api.get(
            `SonarQube/projetos/${encodeURIComponent(sonarIdAtual)}/configuracao`
          );
          const cfg = resConfig.data as ConfiguracaoSonarApi;

          if (ativo && cfg) {
            if (cfg.chaveSonar) setProjectKey(cfg.chaveSonar);
            if (cfg.urlSonarQube) setSonarHostUrl(cfg.urlSonarQube);
            if (cfg.caminhoArquivo) setCaminhoArquivoYaml(cfg.caminhoArquivo);
            if (cfg.conteudoYaml) setYamlDaApi(cfg.conteudoYaml);
            if (Array.isArray(cfg.secretsGithub)) {
              setSecretsDaApi(cfg.secretsGithub);
            }
          }
        }
      } catch {
        // Fallback silencioso para manter os defaults locais caso ainda não carregue
      } finally {
        if (ativo) setCarregandoConfig(false);
      }
    }

    carregarDadosIniciais();

    return () => {
      ativo = false;
    };
  }, [resolverProjetoSonarId, projetoSonarIdInicial, projectKeyInicial]);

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

    if (workflowTipo === ".NET" && yamlDaApi) {
      return yamlDaApi;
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
  }, [workflowTipo, osSelecionado, projectKey, yamlDaApi]);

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

  // Resolve o projetoSonarId antes de chamar GET api/SonarQube/projetos/{id}/token
  const handleGerarToken = useCallback(async () => {
    setErroToken(null);
    setGerandoToken(true);
    setTokenConfirmado(false);

    try {
      const sonarIdFinal = await resolverProjetoSonarId();

      if (!sonarIdFinal) {
        setErroToken(
          "Não foi possível localizar o projetoSonarId vinculado ao projeto no SkaL4ble. Verifique se o projetoSonarId é retornado pelo backend ou clique em 'Pular por agora'."
        );
        return;
      }

      const { data } = await api.get(
        `SonarQube/projetos/${encodeURIComponent(sonarIdFinal)}/token`
      );

      const tokenRecebido =
        data?.token ??
        data?.Token ??
        data?.value ??
        data?.Value ??
        (typeof data === "string" ? data : null);

      if (!tokenRecebido) {
        throw new Error("A API não retornou o token do projeto.");
      }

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

      setErroToken(
        msgApi || apiErr?.message || "Erro ao obter token do SonarQube."
      );
    } finally {
      setGerandoToken(false);
    }
  }, [resolverProjetoSonarId]);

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
  }, [
    onPular,
    onConcluir,
    workflowTipo,
    osSelecionado,
    tokenGerado,
    tokenConfirmado,
  ]);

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
    projetoSonarId: resolvedSonarId,
    projectKey,
    sonarHostUrl,
    caminhoArquivoYaml,
    secretsDaApi,
    workflowsDisponiveis,
    workflowOptions: WORKFLOW_PERMITIDOS,
    workflowTipo,
    setWorkflowTipo,
    osSelecionado,
    setOsSelecionado,
    tokenGerado,
    setTokenGerado,
    gerandoToken,
    carregandoConfig,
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
    handlePularClick,
    handleSubmit,
  };
}