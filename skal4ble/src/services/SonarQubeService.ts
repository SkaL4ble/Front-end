import { api } from "./api/api";
import { IssueSonar } from "@/src/@types/sonarqube";

export const sonarQubeFrontService = {
  // Ajuste a rota conforme o controller da sua API .NET (ex.: "SonarQube/issues/projeto/{chave}")
  async listarIssuesProjeto(chaveProjetoSonar: string): Promise<IssueSonar[]> {
    try {
      const response = await api.get<IssueSonar[]>(
        `SonarQube/projetos/${encodeURIComponent(chaveProjetoSonar)}/issues`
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
    chaveProjetoSonar: string,
    emailFuncionario: string
  ): Promise<IssueSonar[]> {
    try {
      const response = await api.get<IssueSonar[]>(
        `SonarQube/projetos/${encodeURIComponent(chaveProjetoSonar)}/issues/funcionario`,
        { params: { email: emailFuncionario } }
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
};