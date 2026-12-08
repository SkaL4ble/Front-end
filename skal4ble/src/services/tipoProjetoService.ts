import { api } from "./api/api";
import { TipoProjeto } from "@/src/@types/projeto";

export const TipoProjetoService = {
    async ListarTiposProjeto(): Promise<TipoProjeto[]>{
        const response = await api.get<TipoProjeto[]>("TipoProjeto");
        
        return response.data
    }
}