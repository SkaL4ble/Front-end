'use client';

import { useState } from 'react';
import type { redefinicao, solicitacao } from '@/src/@types/authTypes/redefinicao-senha';
import { autenticacaoService } from '@/src/services/authService/redefinirSenhaService';

const MENSAGEM_PADRAO_SOLICITACAO =
  'Se o e-mail estiver cadastrado, enviaremos as instruções.';
const MENSAGEM_PADRAO_REDEFINICAO = 'Sua senha foi redefinida com sucesso.';

export function useSolicitacaoRedefinicao() {
  const [enviando, setEnviando] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);

  const limparMensagens = () => {
    setMensagemSucesso(null);
    setMensagemErro(null);
  };

  const solicitar = async (dados: solicitacao): Promise<boolean> => {
    setEnviando(true);
    limparMensagens();

    try {
      const mensagem = await autenticacaoService.solicitarRedefinicao(dados);
      setMensagemSucesso(mensagem || MENSAGEM_PADRAO_SOLICITACAO);
      return true;
    } catch (error: unknown) {
      setMensagemErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível solicitar a redefinição de senha.',
      );
      return false;
    } finally {
      setEnviando(false);
    }
  };

  const redefinir = async (
    email: string,
    dados: redefinicao,
  ): Promise<boolean> => {
    setEnviando(true);
    limparMensagens();

    try {
      const mensagem = await autenticacaoService.redefinirSenha(email, dados);
      setMensagemSucesso(mensagem || MENSAGEM_PADRAO_REDEFINICAO);
      return true;
    } catch (error: unknown) {
      setMensagemErro(
        error instanceof Error
          ? error.message
          : 'Não foi possível redefinir a senha.',
      );
      return false;
    } finally {
      setEnviando(false);
    }
  };

  return {
    enviando,
    mensagemSucesso,
    mensagemErro,
    limparMensagens,
    solicitar,
    redefinir,
  };
}
