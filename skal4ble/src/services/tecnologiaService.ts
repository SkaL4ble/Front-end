import { Tecnologia } from "@/src/@types/tecnologia";
import { api } from "./api/api";

export const tecnologiaService = {
    async ListarTecnologias(): Promise<Tecnologia[]> {
        const response = await api.get<Tecnologia[]>("Tecnologia");
        return response.data;
    }
}