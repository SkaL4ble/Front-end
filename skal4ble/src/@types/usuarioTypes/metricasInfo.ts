import type { LucideIcon } from "lucide-react";
import {
  CalendarClock,
  Gauge,
  ShieldCheck,
  Ticket,
  Timer,
} from "lucide-react";
import { Metricas } from "@/src/@types/usuarioTypes/metricas";

/**
 * Tipos de exibição usados pelo modal de informações da métrica.
 * O objetivo é espelhar, de forma legível, todos os campos do
 * ListarMetricaDto exposto pelo Swagger da API.
 */
export type TipoValorInfo =
  | "texto"
  | "numero"
  | "decimal"
  | "data"
  | "dataHora"
  | "nota"
  | "percentual"
  | "vazio";

export interface CampoInfoMetrica {
  /** Identificador único dentro da seção. */
  id: string;
  /** Rótulo amigável exibido ao usuário. */
  rotulo: string;
  /** Valor já formatado para pt-BR (ou "—" quando ausente). */
  valor: string;
  tipo: TipoValorInfo;
  /** Nome exato do campo no ListarMetricaDto (ajuda a amarrar com o Swagger). */
  campoSwagger?: string;
  /** Nota de 0 a 100 usada para desenhar a barra de progresso. */
  nota?: number;
  /** Indica valores derivados, que não vêm direto da API. */
  calculado?: boolean;
}

export interface SecaoInfoMetrica {
  id: string;
  titulo: string;
  descricao: string;
  icone: LucideIcon;
  /** Seções marcadas como destaque ocupam a largura total do modal. */
  destaque?: boolean;
  campos: CampoInfoMetrica[];
}

const SEM_VALOR = "—";

/* =========================== */
/*   Formatadores              */
/* =========================== */

function paraData(valor?: Date | string | null): Date | null {
  if (!valor) return null;

  const data = valor instanceof Date ? valor : new Date(valor);

  return Number.isNaN(data.getTime()) ? null : data;
}

export function formatarData(valor?: Date | string | null): string {
  const data = paraData(valor);

  return data ? data.toLocaleDateString("pt-BR") : SEM_VALOR;
}

export function formatarDataHora(valor?: Date | string | null): string {
  const data = paraData(valor);

  if (!data) return SEM_VALOR;

  return `${data.toLocaleDateString("pt-BR")} às ${data.toLocaleTimeString(
    "pt-BR",
    { hour: "2-digit", minute: "2-digit" }
  )}`;
}

export function formatarNumero(valor?: number | null): string {
  if (valor == null || !Number.isFinite(valor)) return SEM_VALOR;

  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 0,
  }).format(valor);
}

export function formatarDecimal(valor?: number | null): string {
  if (valor == null || !Number.isFinite(valor)) return SEM_VALOR;

  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(valor);
}

export function formatarNota(valor?: number | null): string {
  if (valor == null || !Number.isFinite(valor)) return SEM_VALOR;

  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(valor);
}

function formatarPercentual(valor: number): string {
  return `${new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(valor)}%`;
}

function calcularPercentual(parte?: number | null, total?: number | null) {
  if (!parte || !total || total <= 0) return null;

  return Math.min(100, Math.max(0, (parte / total) * 100));
}

function normalizarNota(valor?: number | null): number | undefined {
  if (valor == null || !Number.isFinite(valor)) return undefined;

  return Math.min(100, Math.max(0, valor));
}

/* =========================== */
/*   Campos por seção          */
/* =========================== */

export function montarSecoesInfoMetrica(
  metrica: Metricas | null
): SecaoInfoMetrica[] {
  const numero = (valor?: number | null) => formatarNumero(valor);
  const decimal = (valor?: number | null) => formatarDecimal(valor);

  const taxaConclusao = calcularPercentual(
    metrica?.ticketsConcluidos,
    metrica?.ticketsAtribuidos
  );

  const taxaNoPrazo = calcularPercentual(
    metrica?.ticketsConcluidosNoPrazo,
    metrica?.ticketsComPrazo
  );

  const notasDisponiveis = [
    metrica?.notaQuantidade,
    metrica?.notaVelocidade,
    metrica?.qualidadeSonar,
  ].filter(
    (nota): nota is number => nota != null && Number.isFinite(nota)
  );

  const mediaNotas =
    notasDisponiveis.length > 0
      ? notasDisponiveis.reduce((total, nota) => total + nota, 0) /
        notasDisponiveis.length
      : null;

  const totalIssues =
    metrica != null
      ? metrica.issuesManutencao +
        metrica.issuesConfiabilidade +
        metrica.issuesSeguranca
      : null;

  return [
    {
      id: "periodo",
      titulo: "Identificação e período",
      descricao: "Chaves do registro e janela avaliada.",
      icone: CalendarClock,
      campos: [
        {
          id: "usuarioId",
          rotulo: "Funcionário (ID)",
          valor: metrica?.usuarioId || SEM_VALOR,
          tipo: "texto",
          campoSwagger: "usuarioId",
        },
        {
          id: "periodoInicio",
          rotulo: "Início do período",
          valor: formatarData(metrica?.periodoInicio),
          tipo: "data",
          campoSwagger: "periodoInicio",
        },
        {
          id: "periodoFim",
          rotulo: "Fim do período",
          valor: formatarData(metrica?.periodoFim),
          tipo: "data",
          campoSwagger: "periodoFim",
        },
        {
          id: "ultimaAtividade",
          rotulo: "Última atividade",
          valor: formatarDataHora(metrica?.ultimaAtividade),
          tipo: metrica?.ultimaAtividade ? "dataHora" : "vazio",
          campoSwagger: "ultimaAtividade",
        },
        {
          id: "dataUltimaQualidadeSonar",
          rotulo: "Última coleta do Sonar",
          valor: formatarDataHora(metrica?.dataUltimaQualidadeSonar),
          tipo: metrica?.dataUltimaQualidadeSonar ? "dataHora" : "vazio",
          campoSwagger: "dataUltimaQualidadeSonar",
        },
        {
          id: "dataAtualizacao",
          rotulo: "Atualizado em",
          valor: formatarDataHora(metrica?.dataAtualizacao),
          tipo: "dataHora",
          campoSwagger: "dataAtualizacao",
        },
      ],
    },
    {
      id: "notas",
      titulo: "Notas de desempenho",
      descricao: "Escala de 0 a 100 usada no gráfico de desempenho.",
      icone: Gauge,
      destaque: true,
      campos: [
        {
          id: "notaQuantidade",
          rotulo: "Nota de quantidade",
          valor: formatarNota(metrica?.notaQuantidade),
          tipo: "nota",
          campoSwagger: "notaQuantidade",
          nota: normalizarNota(metrica?.notaQuantidade),
        },
        {
          id: "notaVelocidade",
          rotulo: "Nota de velocidade",
          valor: formatarNota(metrica?.notaVelocidade),
          tipo: "nota",
          campoSwagger: "notaVelocidade",
          nota: normalizarNota(metrica?.notaVelocidade),
        },
        {
          id: "qualidadeSonar",
          rotulo: "Qualidade (Sonar)",
          valor: formatarNota(metrica?.qualidadeSonar),
          tipo: "nota",
          campoSwagger: "qualidadeSonar",
          nota: normalizarNota(metrica?.qualidadeSonar),
        },
        {
          id: "mediaNotas",
          rotulo: "Média das três notas",
          valor: formatarNota(mediaNotas),
          tipo: "nota",
          nota: normalizarNota(mediaNotas),
          calculado: true,
        },
      ],
    },
    {
      id: "tickets",
      titulo: "Tickets",
      descricao: "Volume atribuído, entregue e pontos gerados.",
      icone: Ticket,
      campos: [
        {
          id: "ticketsAtribuidos",
          rotulo: "Atribuídos",
          valor: numero(metrica?.ticketsAtribuidos),
          tipo: "numero",
          campoSwagger: "ticketsAtribuidos",
        },
        {
          id: "ticketsConcluidos",
          rotulo: "Concluídos",
          valor: numero(metrica?.ticketsConcluidos),
          tipo: "numero",
          campoSwagger: "ticketsConcluidos",
        },
        {
          id: "ticketsAltaConcluidos",
          rotulo: "Alta prioridade concluídos",
          valor: numero(metrica?.ticketsAltaConcluidos),
          tipo: "numero",
          campoSwagger: "ticketsAltaConcluidos",
        },
        {
          id: "ticketsMediaConcluidos",
          rotulo: "Média prioridade concluídos",
          valor: numero(metrica?.ticketsMediaConcluidos),
          tipo: "numero",
          campoSwagger: "ticketsMediaConcluidos",
        },
        {
          id: "ticketsBaixaConcluidos",
          rotulo: "Baixa prioridade concluídos",
          valor: numero(metrica?.ticketsBaixaConcluidos),
          tipo: "numero",
          campoSwagger: "ticketsBaixaConcluidos",
        },
        {
          id: "pontosQuantidade",
          rotulo: "Pontos de quantidade",
          valor: decimal(metrica?.pontosQuantidade),
          tipo: "decimal",
          campoSwagger: "pontosQuantidade",
        },
        {
          id: "taxaConclusao",
          rotulo: "Taxa de conclusão",
          valor: taxaConclusao == null ? SEM_VALOR : formatarPercentual(taxaConclusao),
          tipo: "percentual",
          calculado: true,
        },
      ],
    },
    {
      id: "prazos",
      titulo: "Prazos e atrasos",
      descricao: "Cumprimento de SLA e tempo parado.",
      icone: Timer,
      campos: [
        {
          id: "ticketsComPrazo",
          rotulo: "Tickets com prazo",
          valor: numero(metrica?.ticketsComPrazo),
          tipo: "numero",
          campoSwagger: "ticketsComPrazo",
        },
        {
          id: "ticketsConcluidosNoPrazo",
          rotulo: "Concluídos no prazo",
          valor: numero(metrica?.ticketsConcluidosNoPrazo),
          tipo: "numero",
          campoSwagger: "ticketsConcluidosNoPrazo",
        },
        {
          id: "ticketsConcluidosAtrasados",
          rotulo: "Concluídos com atraso",
          valor: numero(metrica?.ticketsConcluidosAtrasados),
          tipo: "numero",
          campoSwagger: "ticketsConcluidosAtrasados",
        },
        {
          id: "ticketsAbertosAtrasados",
          rotulo: "Abertos em atraso",
          valor: numero(metrica?.ticketsAbertosAtrasados),
          tipo: "numero",
          campoSwagger: "ticketsAbertosAtrasados",
        },
        {
          id: "diasAtrasoAcumulados",
          rotulo: "Dias de atraso acumulados",
          valor: numero(metrica?.diasAtrasoAcumulados),
          tipo: "numero",
          campoSwagger: "diasAtrasoAcumulados",
        },
        {
          id: "diasSemAtividade",
          rotulo: "Dias sem atividade",
          valor: numero(metrica?.diasSemAtividade),
          tipo: "numero",
          campoSwagger: "diasSemAtividade",
        },
        {
          id: "taxaNoPrazo",
          rotulo: "Entregas no prazo",
          valor: taxaNoPrazo == null ? SEM_VALOR : formatarPercentual(taxaNoPrazo),
          tipo: "percentual",
          calculado: true,
        },
      ],
    },
    {
      id: "sonar",
      titulo: "Qualidade Sonar",
      descricao: "Notas e issues por categoria apontadas pela análise.",
      icone: ShieldCheck,
      campos: [
        {
          id: "qualidadeManutencao",
          rotulo: "Qualidade de manutenção",
          valor: decimal(metrica?.qualidadeManutencao),
          tipo: metrica?.qualidadeManutencao == null ? "vazio" : "decimal",
          campoSwagger: "qualidadeManutencao",
        },
        {
          id: "qualidadeConfiabilidade",
          rotulo: "Qualidade de confiabilidade",
          valor: decimal(metrica?.qualidadeConfiabilidade),
          tipo: metrica?.qualidadeConfiabilidade == null ? "vazio" : "decimal",
          campoSwagger: "qualidadeConfiabilidade",
        },
        {
          id: "qualidadeSeguranca",
          rotulo: "Qualidade de segurança",
          valor: decimal(metrica?.qualidadeSeguranca),
          tipo: metrica?.qualidadeSeguranca == null ? "vazio" : "decimal",
          campoSwagger: "qualidadeSeguranca",
        },
        {
          id: "issuesManutencao",
          rotulo: "Issues de manutenção",
          valor: numero(metrica?.issuesManutencao),
          tipo: "numero",
          campoSwagger: "issuesManutencao",
        },
        {
          id: "issuesConfiabilidade",
          rotulo: "Issues de confiabilidade",
          valor: numero(metrica?.issuesConfiabilidade),
          tipo: "numero",
          campoSwagger: "issuesConfiabilidade",
        },
        {
          id: "issuesSeguranca",
          rotulo: "Issues de segurança",
          valor: numero(metrica?.issuesSeguranca),
          tipo: "numero",
          campoSwagger: "issuesSeguranca",
        },
        {
          id: "totalIssues",
          rotulo: "Total de issues",
          valor: totalIssues == null ? SEM_VALOR : numero(totalIssues),
          tipo: "numero",
          calculado: true,
        },
      ],
    },
  ];
}

/**
 * Serializa a métrica para o JSON "cru" exibido no modal, no mesmo formato
 * de nomes de campo do ListarMetricaDto (datas em ISO 8601).
 */
export function serializarMetrica(metrica: Metricas | null): string {
  if (!metrica) return "{}";

  const iso = (valor?: Date | string | null) => {
    const data = paraData(valor);
    return data ? data.toISOString() : null;
  };

  return JSON.stringify(
    {
      usuarioId: metrica.usuarioId,
      notaQuantidade: metrica.notaQuantidade,
      notaVelocidade: metrica.notaVelocidade,
      qualidadeSonar: metrica.qualidadeSonar,
      periodoInicio: iso(metrica.periodoInicio),
      periodoFim: iso(metrica.periodoFim),
      ticketsAtribuidos: metrica.ticketsAtribuidos,
      ticketsConcluidos: metrica.ticketsConcluidos,
      ticketsAltaConcluidos: metrica.ticketsAltaConcluidos,
      ticketsMediaConcluidos: metrica.ticketsMediaConcluidos,
      ticketsBaixaConcluidos: metrica.ticketsBaixaConcluidos,
      pontosQuantidade: metrica.pontosQuantidade,
      ticketsComPrazo: metrica.ticketsComPrazo,
      ticketsConcluidosNoPrazo: metrica.ticketsConcluidosNoPrazo,
      ticketsConcluidosAtrasados: metrica.ticketsConcluidosAtrasados,
      ticketsAbertosAtrasados: metrica.ticketsAbertosAtrasados,
      diasAtrasoAcumulados: metrica.diasAtrasoAcumulados,
      diasSemAtividade: metrica.diasSemAtividade,
      ultimaAtividade: iso(metrica.ultimaAtividade),
      qualidadeManutencao: metrica.qualidadeManutencao,
      qualidadeConfiabilidade: metrica.qualidadeConfiabilidade,
      qualidadeSeguranca: metrica.qualidadeSeguranca,
      issuesManutencao: metrica.issuesManutencao,
      issuesConfiabilidade: metrica.issuesConfiabilidade,
      issuesSeguranca: metrica.issuesSeguranca,
      dataUltimaQualidadeSonar: iso(metrica.dataUltimaQualidadeSonar),
      dataAtualizacao: iso(metrica.dataAtualizacao),
    },
    null,
    2
  );
}
