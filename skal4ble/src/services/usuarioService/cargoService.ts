import { api } from "../api/api";
import { cargo } from "@/src/@types/usuarioTypes/cargo";

export const cargoService = {
    async ListarCargo(): Promise<cargo[]>{
        const response = await api.get<cargo[]>("Cargo");
        
        return response.data
    },

    async ObterCargoPorId(id: number): Promise<cargo | null> {
        try {
            const response = await api.get<cargo>(`Cargo/${id}`);
            return response.data;
        } catch (error) {
            console.error("Erro ao obter o cargo:", error);
            return null;
        }
    }
}