import axios from "axios";
import { redefinicao, solicitacao } from "@/src/@types/authTypes/redefinicao-senha";
import { api } from "../api/api";

function mensagemErroApi(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data: unknown = error.response?.data;

    if (typeof data === "string" && data.trim()) {
      return data;
    }

    if (
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof data.message === "string"
    ) {
      return data.message;
    }
  }

  return error instanceof Error && error.message ? error.message : fallback;
}

export const autenticacaoService = {
  async solicitarRedefinicao(dados: solicitacao): Promise<string> {
    try {
      const response = await api.post<string>(
        "Autenticacao/solicitar-redefinicao",
        dados,
      );
      return response.data;
    } catch (error: unknown) {
      throw new Error(
        mensagemErroApi(error, "Não foi possível solicitar a redefinição de senha."),
      );
    }
  },

  async redefinirSenha(email: string, dados: redefinicao): Promise<string> {
    try {
      const response = await api.post<string>("Autenticacao/redefinir-senha", {
        email,
        ...dados,
      });
      return response.data;
    } catch (error: unknown) {
      throw new Error(
        mensagemErroApi(error, "Não foi possível redefinir a senha."),
      );
    }
  },
};
