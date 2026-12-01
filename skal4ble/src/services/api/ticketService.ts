import {
  CreateTicketPayload,
  TicketResponse,
  UpdateTicketPayload,
} from "@/src/services/api/ticket";
import { api } from "./api";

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
  async listarTickets(): Promise<TicketResponse[]> {
    try {
      const response = await api.get<TicketResponse[]>("Ticket");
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

  async mudarStatusTicket(id: number, statusTicketId: number): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/status/${statusTicketId}`);
    } catch (error: any) {
      throw new Error(
        extrairMensagem(error, "Erro ao atualizar status do ticket.")
      );
    }
  },
};