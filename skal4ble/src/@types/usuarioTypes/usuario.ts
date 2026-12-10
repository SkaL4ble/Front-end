import { Tecnologia } from "@/src/@types/tecnologiaTypes/tecnologia";

export interface Usuario {
    usuarioId: string;
    nomeUsuario: string;
    nomeGit: string;
    emailPessoal: string;
    emailGitPrincipal: string;
    dataAdmissao: string;
    tipoUsuario: string;
    cargo: string;
    atuacao: string;
    ativo: boolean;
    tipoUsuarioId: string;
    cargoId: number;
    atuacaoId: number;
    projetosIds: string[];
    ticketsIds: number[];
    tecnologiasIds: number[];
    tecnologias?: Tecnologia[];
}

export interface ListarUsuarios {
    usuarioId: string,
    nomeUsuario: string,
    emailPessoal: string,
    tipoUsuario?: string,
    cargo: string,
    atuacao: string,
}

export interface CriarFuncionario {
    nomeUsuario: string;
    emailPessoal: string;
    nomeGit: string;
    emailGit: string;
    dataAdmissao?: string | null;
    cargoId: number;
    atuacaoId: number;
}

export interface AtualizarFuncionario {
    nomeUsuario: string;
    emailPessoal: string;
    dataAdmissao?: string | null;
    cargoId: number;
    atuacaoId: number;
}
