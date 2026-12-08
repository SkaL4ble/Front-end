import { StatusProjeto } from "@/src/@types/projetoTypes/projeto";
import { api } from "../api/api";

export const StatusProjetoService = {
    async ListarStatusProjeto(): Promise<StatusProjeto[]>{
        const response = await api.get<StatusProjeto[]>("StatusProjeto");

        return response.data
    }
}