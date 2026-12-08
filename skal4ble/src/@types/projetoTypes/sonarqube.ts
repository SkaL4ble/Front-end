export interface IssueSonar {
  chave: string;
  regra: string;
  severidade?: string;
  tipo?: string;
  mensagem: string;
  componente?: string;
  linha?: number | null;
  autor?: string | null;
  status?: string;
  dataCriacao?: string;
  esforcoRemediacao?: string | null;
  comoCorrigir?: string | null;
}

export interface IssuesNumero {
  projeto: string;
  bugs: number;
  vulnerabilidades: number;
  codeSmells: number;
}

export type SonarWorkflowTipo = "Maven" | "JS/TS & Web" | ".NET";
export type SonarRunnerOS = "Linux" | "Windows" | "macOS";

export interface SecretGithubItem {
  nome: string;
  descricao?: string;
  valor?: string | null;
}

export interface ConfiguracaoSonarApi {
  projetoId: string;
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

export interface UseConfigurarSonarQubeParams {
  projetoId?: number | string;
  workflowInicial?: SonarWorkflowTipo;
  onVoltar?: () => void;
  onConcluir?: (dados: ResultadoConfiguracaoSonar) => void;
  onPular?: () => void;
}