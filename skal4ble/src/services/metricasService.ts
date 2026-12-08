import { HistoricoMetrica, Metricas } from "@/src/@types/metricas";
import { api } from "./api/api";

export const MetricasService = {
    async ObterMetricaPorId(id: string): Promise<Metricas> {
        const response = await api.get<Metricas>(`Metrica/${id}`);
        return response.data;
    },

    async ListarHistorico(
        id: string,
        periodoInicio?: string,
        periodoFim?: string
    ): Promise<HistoricoMetrica[]> {
        const params = new URLSearchParams();

        if (periodoInicio) params.set("periodoInicio", periodoInicio);
        if (periodoFim) params.set("periodoFim", periodoFim);

        const query = params.toString();
        const response = await api.get<HistoricoMetrica[]>(
            `Metrica/${id}/historico${query ? `?${query}` : ""}`
        );

        return response.data;
    },
};
