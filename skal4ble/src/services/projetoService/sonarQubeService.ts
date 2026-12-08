import { api } from "../api/api";
import { ConfiguracaoSonarApi, IssuesNumero, IssueSonar } from "@/src/@types/projetoTypes/sonarqube";

export const sonarQubeFrontService = {
  async obterConfiguracao(projetoId: string): Promise<ConfiguracaoSonarApi> {
    try {
      const response = await api.get<ConfiguracaoSonarApi | { data: ConfiguracaoSonarApi }>(
        `SonarQube/projetos/${encodeURIComponent(projetoId)}/configuracao`
      );
      const resultado = response.data;
      return "data" in resultado ? resultado.data : resultado;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data ||
          "Erro ao buscar a configuração do SonarQube."
      );
    }
  },

   async listarIssuesProjeto(projetoId: string): Promise<IssueSonar[]> {
    try {
      const response = await api.get<IssueSonar[]>(
        `SonarQube/projetos/${projetoId}/issues`
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data ||
          "Erro ao buscar issues do SonarQube."
      );
    }
  },

  // Ajuste a rota conforme o controller da sua API .NET
  async listarIssuesFuncionario(
    usuarioId: string,
  ): Promise<IssueSonar[]> {
    try {
      const response = await api.get<IssueSonar[]>(
        `SonarQube/usuarios/${usuarioId}/issues`
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data ||
          "Erro ao buscar issues do funcionário no SonarQube."
      );
    }
  },

  async listarNumeroIssuesProjeto(
    projetoId: string
  ): Promise<IssuesNumero> {
    try {
      const response = await api.get<IssuesNumero>(
        `SonarQube/projetos/${projetoId}/quantidade`
      );
      return response.data;
    } catch (error: any) {
      throw new Error(
        error?.response?.data?.message ||
          error?.response?.data ||
          "Erro ao buscar número de issues do projeto no SonarQube."
      );
    }
  }
};