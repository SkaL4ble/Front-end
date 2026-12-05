import { Tecnologia } from "./tecnologia";

export interface Projeto 
{
  projetoId: string,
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
  documentacoes: DocumentacaoProjeto[],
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

export interface StatusProjeto{
    statusProjetoId: number,
    nomeStatusProjeto: string
}

export interface TipoProjeto{
    tipoProjetoId: number,
    nomeTipoProjeto: string
}