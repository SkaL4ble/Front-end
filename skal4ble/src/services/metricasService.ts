import { Metricas } from "@/src/@types/metricas";
import { api } from "./api/api";

export const MetricasService = {
    async ObterMetricaPorId(id: string): Promise<Metricas> {
        const response = await api.get<Metricas>(`Metrica/${id}`);
        console.log(response.data)
        return response.data;
    }
}