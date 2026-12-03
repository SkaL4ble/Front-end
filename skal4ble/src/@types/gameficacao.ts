export type EloId = 'bronze' | 'prata' | 'ouro' | 'platina';

export interface TrilhaRecomendacao {
  [key: string]: unknown;
}

export interface TipoTicketGameficacao {
  tipoTicketId: number;
  nomeTipoTicket: string;
  afinidadeMedia: number;
  experienciaTipoTicket: number;
  nivelTipoTicket: number;
  numeroAtribuicoes: number;
}

export interface RecomendacaoGameficacao {
  tipoTicketId: number;
  nomeTipoTicket: string;
  tipoRecomendacao: string;
  justificativa: string;
  nivelAtual: number;
  nivelRecomendado: number;
  quantidadeTicketsRelacionados: number;
  quantidadeProjetosRelacionados: number;
  prioridade: number;
  trilhas: TrilhaRecomendacao[];
}

export interface GameficacaoFuncionario {
  usuarioId: string;
  experienciaTotal: number;
  nivelGeral: number;
  dataAtualizacao: string;
  tiposTicket: TipoTicketGameficacao[];
  recomendacoes: RecomendacaoGameficacao[];
}

export interface UsuarioResumoTrilha {
  usuarioId: string;
  nomeUsuario: string;
  cargo?: string;
  atuacao?: string;
  tipoUsuario?: string;
}