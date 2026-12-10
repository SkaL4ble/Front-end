
import { AtualizarFuncionario, CriarFuncionario, Usuario } from "@/src/@types/usuarioTypes/usuario";
import { api } from "../api/api";

export interface FiltroListarUsuarios {
    nome?: string;
    nomeGithub?: string;
    cargo?: string;
}

export const UsuarioService = {
    async ListarUsuarios(filtros?: FiltroListarUsuarios): Promise<Usuario[]> {
        const response = await api.get<Usuario[]>("Usuario", {
            params: filtros,
        });

        return response.data;
    },

    async CadastrarUsuario(dados: CriarFuncionario): Promise<void> {
        await api.post<void>("Usuario", dados);
    },

    async AtualizarUsuario(
        id: string,
        dados: AtualizarFuncionario
    ): Promise<void> {
        try {
            await api.put<void>(`Usuario/${encodeURIComponent(id)}`, dados);
        } catch (error: any) {
            const mensagem = error?.response?.data;

            throw new Error(
                typeof mensagem === "string" && mensagem
                    ? mensagem
                    : "Não foi possível atualizar o funcionário."
            );
        }
    },

    async ObterUsuarioPorId(id: string): Promise<Usuario> {
        try {
            const response = await api.get<Usuario>(
                `Usuario/${encodeURIComponent(id)}`
            );

            return {
                ...response.data,
                tecnologias: Array.isArray(response.data.tecnologias)
                    ? response.data.tecnologias
                    : [],
            };
        } catch (error: any) {
            const mensagem = error?.response?.data;

            throw new Error(
                typeof mensagem === "string" && mensagem
                    ? mensagem
                    : "Funcionário não encontrado."
            );
        }
    },

};
