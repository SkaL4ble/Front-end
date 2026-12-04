import { CriarProjeto, Projeto } from "@/src/@types/projeto";
import { api } from "./api";
import { DraftNovoProjeto } from "@/src/@types/novo-projeto-draft";

export const projetoService = {
    async ListarProjetos(): Promise<Projeto[]> {
        const response = await api.get<Projeto[]>("Projeto");

        return response.data;
    },

    async cadastrarProjeto(dados: DraftNovoProjeto): Promise<void> {
        try {
            const formData = new FormData();

            formData.append("Nome", dados.etapa1.nome);
            formData.append("Descricao", dados.etapa2.descricao ?? "");
            formData.append("Prazo", dados.etapa1.prazo ?? "");
            formData.append("LinkRepositorio", dados.etapa1.linkRepositorio);
            formData.append("StatusId", dados.etapa1.status.toString());
            formData.append("TipoId", dados.etapa1.tipo.toString());

            dados.etapa1.tecnologias?.forEach((techId) => {
                formData.append("TecnologiasIds", String(techId));
            });

            dados.etapa2.documentacoes?.forEach((link) => {
                formData.append("Documentacoes", link.url);
            });

            dados.etapa3?.selectedMemberIds?.forEach((usuarioId) => {
                formData.append("UsuariosId", usuarioId);
            });

            console.table(Array.from(formData.entries()));
            await api.post("Projeto", formData);

        } catch (error: any) {
            console.error("ERRO DETALHADO DA API:", error.response?.data);
            throw new Error(
                error.response?.data?.message ||
                JSON.stringify(error.response?.data?.errors) ||
                "Erro ao cadastrar projeto."
            );
        }
    },

    async obterProjetoPorId(projetoId: string): Promise<Projeto> {
        try {
            const response = await api.get<Projeto>(`Projeto/${projetoId}`);
            return response.data;
        } catch (error: any) {
            console.error("ERRO DETALHADO DA API:", error.response?.data);
            throw new Error(
                error.response?.data?.message || JSON.stringify(error.response?.data?.errors) || "Erro ao obter projeto."
            );
        }
    },
};
