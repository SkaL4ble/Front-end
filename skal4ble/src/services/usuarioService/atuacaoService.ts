import { atuacao } from "@/src/@types/usuarioTypes/atuacao";
import { api } from "../api/api";

export const atuacaoService = {
    async ListarAtuacao(): Promise<atuacao[]> {
        const response = await api.get<atuacao[]>("Atuacao");
        return response.data;
    },

    async ObterAtuacaoPorId(id: number): Promise<atuacao> {
        const response = await api.get<atuacao>(`Atuacao/${id}`);
        return response.data;
    },
};

export const AtuacaoService = atuacaoService;