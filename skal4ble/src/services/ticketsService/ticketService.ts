import {
  CreateTicketPayload,
  TicketFilterParams,
  TicketResponse,
  UpdateTicketPayload,
} from "@/src/@types/ticketsTypes/ticket";
import { api } from "../api/api";

// Monta uma mensagem de erro informativa a partir da resposta da API:
// "<mensagem padrão> (HTTP <status>) - <detalhe>"
function extrairMensagem(error: any, padrao: string): string {
  const status = error.response?.status;
  const data = error.response?.data;

  let detalhe = "";
  if (typeof data === "string") {
    detalhe = data;
  } else if (data?.message) {
    detalhe = data.message;
  } else if (data?.errors) {
    // Formato de validação do ASP.NET: { errors: { Campo: ["mensagem"] } }
    detalhe = Object.entries(data.errors)
      .map(([campo, msgs]) => `${campo}: ${(msgs as string[]).join(", ")}`)
      .join(" | ");
  } else if (data?.title) {
    detalhe = data.title;
  }

  return `${padrao}${status ? ` (HTTP ${status})` : ""}${detalhe ? ` - ${detalhe}` : ""}`;
}

export const ticketService = {
  async listarTickets(filtro: TicketFilterParams = {}): Promise<TicketResponse[]> {
    try {
      const params = new URLSearchParams();

      if (filtro.usuarioId) params.set("UsuarioId", filtro.usuarioId);
      if (filtro.projetoId) params.set("ProjetoId", filtro.projetoId);
      if (filtro.statusTicketId !== undefined) {
        params.set("StatusTicketId", String(filtro.statusTicketId));
      }
      if (filtro.tipoTicketId !== undefined) {
        params.set("TipoTicketId", String(filtro.tipoTicketId));
      }
      if (filtro.prioridade !== undefined) {
        params.set("Prioridade", String(filtro.prioridade));
      }
      if (filtro.dataInicio) params.set("DataInicio", filtro.dataInicio);
      if (filtro.dataFim) params.set("DataFim", filtro.dataFim);
      if (filtro.nome?.trim()) params.set("Nome", filtro.nome.trim());

      const query = params.toString();
      const url = query ? `Ticket?${query}` : "Ticket";

      const response = await api.get<TicketResponse[]>(url);
      return response.data;
    } catch (error: any) {
      throw new Error(extrairMensagem(error, "Erro ao listar tickets."));
    }
  },

  async criarTicket(dados: CreateTicketPayload): Promise<void> {
    try {
      await api.post("Ticket", dados);
    } catch (error: any) {
      throw new Error(extrairMensagem(error, "Erro ao criar ticket."));
    }
  },

  async atualizarTicket(id: number, dados: UpdateTicketPayload): Promise<void> {
    try {
      await api.put(`Ticket/${id}`, dados);
    } catch (error: any) {
      throw new Error(extrairMensagem(error, "Erro ao atualizar ticket."));
    }
  },

  async solicitarTransferencia(
    id: number,
    dados: { usuarioDestinoId: string; motivo: string | null }
  ): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/transferencia`, dados);
    } catch (error: any) {
      throw new Error(
        extrairMensagem(error, "Erro ao pedir transferência do ticket.")
      );
    }
  },

  async aprovarTransferencia(id: number): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/transferencia/aprovar`);
    } catch (error: any) {
      throw new Error(
        extrairMensagem(error, "Erro ao aprovar a transferência do ticket.")
      );
    }
  },

  async recusarTransferencia(id: number): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/transferencia/recusar`);
    } catch (error: any) {
      throw new Error(
        extrairMensagem(error, "Erro ao recusar a transferência do ticket.")
      );
    }
  },

  async mudarStatusTicket(id: number, statusTicketId: number): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/status/${statusTicketId}`);
    } catch (error: any) {
      throw new Error(
        extrairMensagem(error, "Erro ao atualizar status do ticket.")
      );
    }
  },

  // Opcional: caso crie o endpoint PATCH api/Ticket/{id}/projeto/{projetoId} no back-end
  async atribuirProjeto(id: number, projetoId: string): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/projeto/${projetoId}`);
    } catch (error: any) {
      throw new Error(
        extrairMensagem(error, "Erro ao atribuir ticket ao projeto.")
      );
    }
  },

  async deletarTicket(id: number): Promise<void> {
    try {
      await api.delete(`Ticket/${id}`);
    } catch (error: any) {
      throw new Error(extrairMensagem(error, "Erro ao excluir ticket."));
    }
  },
};
