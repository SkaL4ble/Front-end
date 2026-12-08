import { TipoTicket } from "@/src/@types/ticketsTypes/tipo-ticket";
import { api } from "../api/api";

export const tipoTicketService = {
  async listarTipos(): Promise<TipoTicket[]> {
    const response = await api.get<TipoTicket[]>("TipoTicket");
    return response.data;
  },
};
