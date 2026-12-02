'use client';

import { useState } from "react";
import { solicitacao } from "@/src/@types/redefinicao-senha";
import { autenticacaoService } from "@/src/services/api/redefinirSenhaService";

const MENSAGEM_PADRAO =
  "Se o e-mail estiver cadastrado, enviaremos as instruções.";

export function useSolicitacaoRedefinicao() {
  const [enviando, setEnviando] = useState(false);
  const [mensagemSucesso, setMensagemSucesso] = useState<string | null>(null);
  const [mensagemErro, setMensagemErro] = useState<string | null>(null);

  const solicitar = async (dados: solicitacao): Promise<void> => {
    setEnviando(true);
    setMensagemSucesso(null);
    setMensagemErro(null);

    try {
      const mensagem = await autenticacaoService.solicitarRedefinicao(dados);
      setMensagemSucesso(mensagem || MENSAGEM_PADRAO);
    } catch (error: unknown) {
      setMensagemErro(
        error instanceof Error
          ? error.message
          : "Não foi possível solicitar a redefinição de senha.",
      );
    } finally {
      setEnviando(false);
    }
  };

  return { enviando, mensagemSucesso, mensagemErro, solicitar };
}
