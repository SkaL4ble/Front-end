export interface Usuario {
    usuarioId: string;
    nomeUsuario: string;
    emailPessoal: string;
    emailsGit: string[];
    dataAdmissao: string;
    tipoUsuario: string;
    cargo: string;
    atuacao: string;
    imagem: string;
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
    imagem: string,
}

export interface CriarFuncionario {
    nomeUsuario: string;
    emailPessoal: string;
    nomeGit: string;
    emailsGit: string;
    dataAdmissao?: string | null;
    cargoId: number;
    atuacaoId: number;
    imagem?: string | null;
    aptoAEnsinar?: string | null;
}