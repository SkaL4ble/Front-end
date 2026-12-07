export interface ColaboradorTicket {
  usuarioId: string;
  nomeUsuario: string;
}

export interface CreateTicketPayload {
  nomeTicket: string;
  descricao?: string | null;
  prioridade: number;
  dataPrazo: string | null;
  usuarioResponsavel: string | null;
  projetoId: string;
  tipoTicketId: number;
  statusTicketId: number;
}

export interface UpdateTicketPayload extends CreateTicketPayload {
  dataEntrega?: string | null;
}

export interface TicketFilterParams {
  usuarioId?: string;
  projetoId?: string;
  statusTicketId?: number;
  tipoTicketId?: number;
  prioridade?: number;
  dataInicio?: string;
  dataFim?: string;
  nome?: string;
}


/*Alteracao de Colaboradorticket */
export interface TicketResponse {
  ticketId: number;
  nomeTicket: string;
  descricao: string | null;
  prioridade: number;
  dataCriacao: string;
  dataPrazo: string | null;
  dataEntrega: string | null;
  ativo: boolean;
  usuarioResponsavel: string | null;
  nomeUsuarioResponsavel: string | null;
  colaboradores: ColaboradorTicket[];
  projetoId: string;
  nomeProjeto: string;
  tipoTicketId: number;
  nomeTipoTicket: string;
  statusTicketId: number;
  nomeStatusTicket: string;
  transferenciaParaUsuarioId: string | null;
  nomeTransferenciaParaUsuario: string | null;
  transferenciaMotivo: string | null;
  transferenciaSolicitadaEm: string | null;
}