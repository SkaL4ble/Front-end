import { Usuario } from "../../@types/usuario";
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
};