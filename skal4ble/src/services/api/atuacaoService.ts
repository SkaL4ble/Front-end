import { atuacao } from "@/src/@types/atuacao";
import { api } from "./api";

export const AtuacaoService = {
    async ObterAtuacaoPorId(id: number): Promise<atuacao> {
        const response = await api.get<atuacao>(`Atuacao/${id}`);
        return response.data;
    }
}