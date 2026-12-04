export type EloId = 'bronze' | 'prata' | 'ouro' | 'platina';

export interface TrilhaRecomendacao {
  trilhaTreinamentoId: number;
  nomeTrilha: string;
  descricao?: string | null;
  nivel: number;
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
  nivelAtual: number;
  quantidadeTicketsRelacionados: number;
  quantidadeProjetosRelacionados: number;
  pontuacaoDemanda: number;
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