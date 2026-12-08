import { TipoProjeto } from "@/src/@types/projetoTypes/projeto";
import { api } from "../api/api";

export const TipoProjetoService = {
    async ListarTiposProjeto(): Promise<TipoProjeto[]>{
        const response = await api.get<TipoProjeto[]>("TipoProjeto");
        
        return response.data
    }
}