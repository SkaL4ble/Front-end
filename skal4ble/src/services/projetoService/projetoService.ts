import { DraftNovoProjeto } from "@/src/@types/projetoTypes/novo-projeto-draft";
import { api } from "../api/api";
import { AtualizarProjeto, Projeto, ProjetoListagem } from "@/src/@types/projetoTypes/projeto";

export interface ParametrosListagemProjetos {
  page: number;
  pageSize: number;
  search?: string;
  createdAt?: string;
  deadline?: string;
  collaborators?: string;
  projectType?: string;
  projectStatus?: string;
}

export interface RespostaPaginada<T> {
  items: T[];
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

function montarFormData(dados: DraftNovoProjeto): FormData {
  const formData = new FormData();

  formData.append("Nome", dados.etapa1.nome);
  formData.append("Descricao", dados.etapa2.descricao ?? "");
  formData.append("Prazo", dados.etapa1.prazo ?? "");
  formData.append("LinkRepositorio", dados.etapa1.linkRepositorio ?? "");
  formData.append("StatusId", String(dados.etapa1.status));
  formData.append("TipoId", String(dados.etapa1.tipo));

  // Garante compatibilidade caso o rascunho salve em `tecnologias` ou `tecnologiasIds`
  const etapa1Any = dados.etapa1 as any;
  const listaTecnologias = Array.isArray(etapa1Any.tecnologias)
    ? etapa1Any.tecnologias
    : Array.isArray(etapa1Any.tecnologiasIds)
      ? etapa1Any.tecnologiasIds
      : [];

  const idsValidos = listaTecnologias
    .map((item: any) =>
      typeof item === "object" && item !== null
        ? Number(item.tecnologiaId ?? item.id)
        : Number(item)
    )
    .filter((id: number) => !Number.isNaN(id) && id > 0);

  idsValidos.forEach((id: number) => {
    formData.append("TecnologiasIds", String(id));
  });

  dados.etapa2?.documentacoes?.forEach((documentacao) => {
    formData.append("Documentacoes", documentacao.documentacao);
  });

  dados.etapa3?.selectedMemberIds?.forEach((usuarioId) => {
    formData.append("UsuariosId", usuarioId);
  });

  // Log para você conferir no console exatamente o que está sendo enviado
  console.log("FormData enviado:", Object.fromEntries(formData.entries()), "TecnologiasIds:", formData.getAll("TecnologiasIds"));

  return formData;
}

export const projetoService = {
  async ListarProjetos(
    parametros: ParametrosListagemProjetos
  ): Promise<RespostaPaginada<ProjetoListagem>> {
    const { page, pageSize, ...filtros } = parametros;

    // O FiltroProjetoDto da API expõe a paginação como Pagina/TotalPagina.
    const response = await api.get<RespostaPaginada<ProjetoListagem>>("Projeto", {
      params: {
        ...filtros,
        Pagina: page,
        TotalPagina: pageSize,
      },
    });
    return response.data;
  },

  async cadastrarProjeto(dados: DraftNovoProjeto): Promise<any> {
    try {
      const response = await api.post("Projeto", montarFormData(dados));
      return response.data;
    } catch (error: any) {
      console.error("ERRO DETALHADO DA API:", error.response?.data);
      throw error; // Repassa o erro completo do Axios para o hook ler o response.data
    }
  },

  async atualizarProjeto(
    id: string,
    dados: DraftNovoProjeto
  ): Promise<Projeto> {
    try {
      const response = await api.put<Projeto>(
        `Projeto/${id}`,
        montarFormData(dados)
      );
      return response.data;
    } catch (error: any) {
      console.error("ERRO DETALHADO DA API:", error.response?.data);
      throw error;
    }
  },

  async obterProjetoPorId(projetoId: string): Promise<Projeto> {
    try {
      const response = await api.get<Projeto>(`Projeto/${projetoId}`);
      return response.data;
    } catch (error: any) {
      console.error("ERRO DETALHADO DA API:", error.response?.data);
      throw error;
    }
  },

  async obterProjetoPorIdAtualizar(projetoId: string): Promise<AtualizarProjeto> {
    try {
      const response = await api.get<Projeto>(`Projeto/${projetoId}`);
      console.log(response.data)
      return response.data;
    } catch (error: any) {
      console.error("ERRO DETALHADO DA API:", error.response?.data);
      throw error;
    }
  },
};
