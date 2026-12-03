import { api } from '@/src/services/api/api';
import type {
  GameficacaoFuncionario,
  UsuarioResumoTrilha,
} from '@/src/@types/gameficacao';

export async function obterGameficacaoPorFuncionario(
  usuarioId: string
): Promise<GameficacaoFuncionario> {
  const { data } = await api.get<GameficacaoFuncionario>(
    `funcionarios-gameficacao/${usuarioId}`
  );
  return data;
}

export async function obterUsuarioTrilha(
  usuarioId: string
): Promise<UsuarioResumoTrilha> {
  const { data } = await api.get<UsuarioResumoTrilha>(`Usuario/${usuarioId}`);
  return data;
}