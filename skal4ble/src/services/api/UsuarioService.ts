import { Usuario, CriarFuncionario } from "../../@types/usuario";
import { api } from "./api";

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

    async ObterUsuarioPorId(id: string): Promise<Usuario> {
        const usuarios = await this.ListarUsuarios();
        const encontrado = usuarios.find(
            (u) => String((u as Usuario & { id?: string | number }).id) === String(id)
        );

        if (!encontrado) {
            throw new Error("Funcionário não encontrado.");
        }

        return encontrado;
    },
};