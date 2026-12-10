
import { AtualizarFuncionario, CriarFuncionario, Usuario } from "@/src/@types/usuarioTypes/usuario";
import { api } from "../api/api";

export interface FiltroListarUsuarios {
    nome?: string;
    nomeGithub?: string;
    cargo?: string;
}

export interface RespostaPaginada<T> {
    items: T[];
    page: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
}

export const UsuarioService = {
    async ListarUsuarios(filtros?: FiltroListarUsuarios): Promise<Usuario[]> {
        const response = await api.get<Usuario[]>("Usuario", {
            params: filtros,
        });

        return response.data;
    },

    async ListarUsuariosPaginado(
        page: number,
        pageSize: number,
        filtros: { search?: string; cargoIds?: number[]; atuacaoIds?: number[] } = {}
    ): Promise<RespostaPaginada<Usuario>> {
        const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
        if (filtros.search) params.set("Search", filtros.search);
        filtros.cargoIds?.forEach((id) => params.append("CargoIds", String(id)));
        filtros.atuacaoIds?.forEach((id) => params.append("AtuacaoIds", String(id)));
        const response = await api.get<RespostaPaginada<Usuario>>(`Usuario/paginado?${params.toString()}`);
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
