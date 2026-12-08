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