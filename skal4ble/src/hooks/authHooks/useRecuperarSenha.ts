import { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import { useSolicitacaoRedefinicao } from '@/src/hooks/authHooks/redefinir-senha';

export type EtapaRecuperacao = 'solicitar' | 'redefinir';

export function useRecuperarSenha() {
  const [etapa, setEtapa] = useState<EtapaRecuperacao>('solicitar');
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');
  const [novaSenha, setNovaSenha] = useState('');
  const [solicitacaoEnviada, setSolicitacaoEnviada] = useState(false);
  const [senhaRedefinida, setSenhaRedefinida] = useState(false);

  const {
    enviando,
    mensagemSucesso,
    mensagemErro,
    limparMensagens,
    solicitar,
    redefinir,
  } = useSolicitacaoRedefinicao();

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      limparMensagens();

      if (etapa === 'solicitar') {
        const sucesso = await solicitar({ email: email.trim() });
        setSolicitacaoEnviada(sucesso);
        return;
      }

      const sucesso = await redefinir(email.trim(), {
        token: token.trim(),
        novaSenha,
      });
      setSenhaRedefinida(sucesso);
    },
    [etapa, email, token, novaSenha, limparMensagens, solicitar, redefinir]
  );

  const avancarParaToken = useCallback(() => {
    limparMensagens();
    setEtapa('redefinir');
  }, [limparMensagens]);

  const voltarParaEmail = useCallback(() => {
    limparMensagens();
    setEtapa('solicitar');
    setSolicitacaoEnviada(false);
  }, [limparMensagens]);

  const tituloPagina = senhaRedefinida
    ? 'Senha Redefinida'
    : etapa === 'solicitar'
      ? 'Redefinir Senha'
      : 'Nova Senha';

  return {
    etapa,
    email,
    setEmail,
    token,
    setToken,
    novaSenha,
    setNovaSenha,
    solicitacaoEnviada,
    senhaRedefinida,
    enviando,
    mensagemSucesso,
    mensagemErro,
    tituloPagina,
    handleSubmit,
    avancarParaToken,
    voltarParaEmail,
  };
}