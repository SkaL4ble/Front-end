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
    emailsGit: string;
    dataAdmissao?: string | null;
    cargoId: number;
    atuacaoId: number;
    aptoAEnsinar?: string | null;
}

export interface AtualizarFuncionario {
    nomeUsuario: string;
    emailPessoal: string;
    dataAdmissao?: string | null;
    cargoId: number;
    atuacaoId: number;
}