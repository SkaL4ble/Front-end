export interface ColaboradorTicket {
  usuarioId: string;
  nomeUsuario: string;
  imagemUsuario: string | null;
}

export interface CreateTicketPayload {
  nomeTicket: string;
  prioridade: number;
  dataCriacao: string;
  dataPrazo: string | null;
  dataEntrega: string | null;
  ativo: boolean;
  usuarioResponsavel: string;
  projetoId: string;
  tipoTicketId: number;
  statusTicketId: number;
}

export interface TicketResponse {
  ticketId: number;
  nomeTicket: string;
  prioridade: number;
  dataCriacao: string;
  dataPrazo: string | null;
  dataEntrega: string | null;
  ativo: boolean;
  usuarioResponsavel: string;
  nomeUsuarioResponsavel: string;
  colaboradores: ColaboradorTicket[];
  projetoId: string;
  nomeProjeto: string;
  tipoTicketId: number;
  nomeTipoTicket: string;
  statusTicketId: number;
  nomeStatusTicket: string;
}

export type UpdateTicketPayload = CreateTicketPayload;