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