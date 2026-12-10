import { Tecnologia } from "../tecnologiaTypes/tecnologia";

export interface ProjetoListagem
{
  projetoId: string,
  nome: string,
  autorId: string,
  nomeAutor: string,
  status: string,
  nomeTipo: string,
  prazo: string,
  quantidadeColaboradores: number,
  dataCriacao: string,
}


export interface Projeto
{
  projetoId: string,
  projetoSonarId?: string,
  chaveSonar?: string,
  nome: string,
  descricao: string,
  linkRepositorio: string,
  autorId: string,
  nomeAutor: string,
  statusId: number,
  status: string,
  tipoId: number,
  nomeTipo: string,
  prazo: string,
  quantidadeColaboradores: number,
  dataCriacao: string,
  tecnologias: Tecnologia[],
  usuariosIds: string[],
  usuariosId?: string[],
  documentacoes: DocumentacaoProjeto[],
  usuarios: { usuarioId: string, nomeUsuario: string }[]
}

export interface DocumentacaoProjeto {
  documentacaoId: string;
  documentacao: string; 
}

export interface CriarProjeto {
  Nome: string;
  Prazo: string | null;
  Descricao: string | null;
  LinkRepositorio: string;
  StatusProjetoId: number;
  TipoProjetoId: number;
  UsuariosIds: string[];
}

export interface AtualizarProjeto {
  projetoId: string,
  projetoSonarId?: string,
  chaveSonar?: string,
  nome: string,
  descricao: string,
  linkRepositorio: string,
  autorId: string,
  nomeAutor: string,
  statusId: number,
  status: string,
  tipoId: number,
  nomeTipo: string,
  prazo: string,
  quantidadeColaboradores: number,
  dataCriacao: string,
  tecnologias: Tecnologia[],
  usuariosIds: string[],
  usuariosId?: string[],
  documentacoes: DocumentacaoProjeto[],
  usuarios: { usuarioId: string, nomeUsuario: string }[]
}

export interface StatusProjeto{
    statusProjetoId: number,
    nomeStatusProjeto: string
}

export interface TipoProjeto{
    tipoProjetoId: number,
    nomeTipoProjeto: string
}