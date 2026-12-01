import { CreateTicketPayload, TicketResponse } from "@/src/services/api/ticket";
import { api } from "./api";

export const ticketService = {
  async listarTickets(): Promise<TicketResponse[]> {
    try {
      const response = await api.get<TicketResponse[]>("Ticket");
      return response.data;
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Erro ao listar tickets."
      );
    }
  },

  async criarTicket(dados: CreateTicketPayload): Promise<void> {
    try {
      await api.post("Ticket", dados);
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Erro ao criar ticket."
      );
    }
  },

  async mudarStatusTicket(id: number, statusTicketId: number): Promise<void> {
    try {
      await api.patch(`Ticket/${id}/status/${statusTicketId}`);
    } catch (error: any) {
      throw new Error(
        error.response?.data?.message || "Erro ao atualizar status do ticket."
      );
    }
  },
};