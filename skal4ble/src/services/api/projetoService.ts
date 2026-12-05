import { Projeto } from "@/src/@types/projeto";
import { DraftNovoProjeto } from "@/src/@types/novo-projeto-draft";
import { api } from "./api";

function montarFormData(dados: DraftNovoProjeto): FormData {
  const formData = new FormData();

  formData.append("Nome", dados.etapa1.nome);
  formData.append("Descricao", dados.etapa2.descricao ?? "");
  formData.append("Prazo", dados.etapa1.prazo ?? "");
  formData.append("LinkRepositorio", dados.etapa1.linkRepositorio ?? "");
  formData.append("StatusId", String(dados.etapa1.status));
  formData.append("TipoId", String(dados.etapa1.tipo));

  dados.etapa1.tecnologias?.forEach((tecnologiaId) => {
    formData.append("TecnologiasIds", String(tecnologiaId));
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
    const response = await api.post("Projeto", montarFormData(dados));
    return response.data;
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
};