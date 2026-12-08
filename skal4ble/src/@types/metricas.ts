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

export interface HistoricoMetrica {
    log_MetricaId: number;
    usuarioId: string;

    periodoInicio: Date;
    periodoFim: Date;

    notaQuantidade: number;
    notaVelocidade: number;
    notaQualidade: number;

    qualidadeSonar: number;
    qualidadeManutencao: number | null;
    qualidadeConfiabilidade: number | null;
    qualidadeSeguranca: number | null;

    ticketsAtribuidos: number;
    ticketsConcluidos: number;

    dataFechamento: Date;
}