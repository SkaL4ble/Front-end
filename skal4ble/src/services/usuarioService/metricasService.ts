import { ListarHistoricoMetricasParams, Metricas } from "@/src/@types/usuarioTypes/metricas";
import { api } from "../api/api";


function formatarDataParaApi(
  valor: Date | string
): string {
  const data =
    valor instanceof Date
      ? valor
      : new Date(valor);

  if (Number.isNaN(data.getTime())) {
    throw new Error(
      "Data inválida enviada para o histórico de métricas."
    );
  }

  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

export const MetricasService = {
  async ObterMetricaPorId(
    id: string
  ): Promise<Metricas> {
    const response = await api.get<Metricas>(
      `Metrica/${encodeURIComponent(id)}`
    );

    return response.data;
  },

  async ListarMetricasHistorico(
    params: ListarHistoricoMetricasParams
  ): Promise<Metricas[]> {
    const usuarioId = encodeURIComponent(
      params.usuarioId
    );

    const dias = params.nosUltimosDias


    const response = await api.get<Metricas[]>(
      `Metrica/${usuarioId}/historico`,
      {
        params: {
          dias
        },
      }
    );

    console.log(response.data)
    return response.data;
  },
};