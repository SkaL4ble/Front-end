import { DraftNovoProjeto } from "@/src/@types/projetoTypes/novo-projeto-draft";
import { api } from "../api/api";
import { Projeto } from "@/src/@types/projetoTypes/projeto";

function montarFormData(dados: DraftNovoProjeto): FormData {
  const formData = new FormData();

  formData.append("Nome", dados.etapa1.nome);
  formData.append("Descricao", dados.etapa2.descricao ?? "");
  formData.append("Prazo", dados.etapa1.prazo ?? "");
  formData.append("LinkRepositorio", dados.etapa1.linkRepositorio ?? "");
  formData.append("StatusId", String(dados.etapa1.status));
  formData.append("TipoId", String(dados.etapa1.tipo));

  dados.etapa1.tecnologias?.forEach((tecnologia) => {
    formData.append("TecnologiasIds", String(tecnologia.tecnologiaId));
  });

  dados.etapa2?.documentacoes?.forEach((documentacao) => {
    formData.append("Documentacoes", documentacao.documentacao);
  });

  dados.etapa3?.selectedMemberIds?.forEach((usuarioId) => {
    formData.append("UsuariosId", usuarioId);
  });

  return formData;
}

export const projetoService = {
  async ListarProjetos(): Promise<Projeto[]> {
    const response = await api.get<Projeto[]>("Projeto");
    return response.data;
  },

  async buscarPorId(id: string): Promise<Projeto> {
    const response = await api.get<Projeto>(
      `Projeto/${encodeURIComponent(id)}`
    );

    return response.data;
  },

  async cadastrarProjeto(dados: DraftNovoProjeto): Promise<any> {
    try {
      const response = await api.post("Projeto", montarFormData(dados));
      return response.data;
    } catch (error: any) {
      console.error("ERRO DETALHADO DA API:", error.response?.data);
      throw new Error(
        error.response?.data?.message ||
          JSON.stringify(error.response?.data?.errors) ||
          "Erro ao cadastrar projeto."
      );
    }
  },

  async atualizarProjeto(
    id: string,
    dados: DraftNovoProjeto
  ): Promise<Projeto> {
    const response = await api.put<Projeto>(
      `Projeto/${id}`,
      montarFormData(dados)
    );

    console.log("Response data:", response.data); // Log the response data for debugging

    return response.data;
  },

  async obterProjetoPorId(projetoId: string): Promise<Projeto> {
    try {
      const response = await api.get<Projeto>(`Projeto/${projetoId}`);
      return response.data;
    } catch (error: any) {
      console.error("ERRO DETALHADO DA API:", error.response?.data);

      const mensagem = error?.response?.data;

      throw new Error(
        typeof mensagem === "string" && mensagem
          ? mensagem
          : "Erro ao obter projeto."
      );
    }
  },
};