import secureLocalStorage from "react-secure-storage";
import { Login, LoginResponse } from "@/src/@types/autenticacao";
import { api } from "./api";

export const NEXT_PUBLIC_TOKEN_KEY = "Token";

export const autenticacaoService = {
    async Login(dados: Login): Promise<string> {
        try {
            const response = await api.post<LoginResponse>("Autenticacao/login", dados);
            const token = response.data.token;
            
            secureLocalStorage.setItem(NEXT_PUBLIC_TOKEN_KEY, token);
            console.log("Token armazenado com sucesso:", token);
            return token;
        } catch {
            throw new Error("Email ou senha inválidos");
        }
    },

    async LoginGitHub(code: string): Promise<string> {
        try {
            const response = await api.post<LoginResponse>("Autenticacao/github", { code });
            const token = response.data.token;
            secureLocalStorage.setItem(NEXT_PUBLIC_TOKEN_KEY, token);
            return token;
        } catch (error: any) {
            const mensagem = error?.response?.data;
            throw new Error(typeof mensagem === "string" ? mensagem : "Não foi possível entrar com o GitHub.");
        }
    }
}
