export interface Metricas {
    usuarioId: string;

    periodoInicio: Date;
    periodoFim: Date;

    ticketsAtribuidos: number;
    ticketsConcluidos: number;

    ticketsAltaConcluidos: number;
    ticketsMediaConcluidos: number;
    ticketsBaixaConcluidos: number;

    pontosQuantidade: number;
    notaQuantidade: number;

    ticketsComPrazo: number;
    ticketsConcluidosNoPrazo: number;
    ticketsConcluidosAtrasados: number;
    ticketsAbertosAtrasados: number;

    diasAtrasoAcumulados: number;
    diasSemAtividade: number;

    notaVelocidade: number;

    notaQualidade: number;
    qualidadeSonar: number;
    qualidadeManutencao: number | null;
    qualidadeConfiabilidade: number | null;
    qualidadeSeguranca: number | null;

    issuesManutencao: number;
    issuesConfiabilidade: number;
    issuesSeguranca: number;

    dataUltimaQualidadeSonar: Date | null;
    ultimaAtividade: Date | null;

    dataAtualizacao: Date;
}

export type PeriodoHistoricoKey =
  | "30d"
  | "90d"
  | "12m";

export type PeriodoKey =
  | "atual"
  | "30d"
  | "90d"
  | "12m";

export interface MetricaDesempenho {
  nome: string;
  valor: number;
  cor: string;
}

export interface PerfilInfo {
  nome: string;
  emailGithub: string;
  nomeGithub: string;
  email: string;
}

export interface InfoGeral {
  cargo: string;
  especialidade: string;
  tempoEmpresa: string;
  aptidao: string;
}

export interface PeriodoDados {
  value: PeriodoHistoricoKey;
  label: string;
}

export interface ListarHistoricoMetricasParams {
  usuarioId: string;
  nosUltimosDias : number
}