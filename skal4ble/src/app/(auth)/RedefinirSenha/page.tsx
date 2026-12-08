'use client';

import React, { useState } from 'react';
import type { FormEvent } from 'react';
import Link from 'next/link';
import { KeyRound, Lock, Mail } from 'lucide-react';
import { useSolicitacaoRedefinicao } from '@/src/hooks/redefinir-senha';
import estilos from './redefinir.module.css';

type Etapa = 'solicitar' | 'redefinir';

export default function RecuperarSenhaPage() {
  const [etapa, setEtapa] = useState<Etapa>('solicitar');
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

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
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
  };

  const avancarParaToken = () => {
    limparMensagens();
    setEtapa('redefinir');
  };

  const voltarParaEmail = () => {
    limparMensagens();
    setEtapa('solicitar');
    setSolicitacaoEnviada(false);
  };

  return (
    <main>
      <section className={estilos.painelLogo}>
        <div className={estilos.overlayConteudo}>
          <p className={estilos.rotuloBoasVindas}>Bem</p>
          <p className={estilos.rotuloBoasVindas}>vindo(a) ao</p>
          <h1 className={estilos.tituloDestaque}>SkaL4ble!</h1>
        </div>
      </section>

      <section className={estilos.painelFormulario}>
        <div className={estilos.caixaLogin}>
          <h1 className={estilos.tituloLogin}>
            {senhaRedefinida
              ? 'Senha Redefinida'
              : etapa === 'solicitar'
                ? 'Redefinir Senha'
                : 'Nova Senha'}
          </h1>

          {senhaRedefinida ? (
            <div className={estilos.formulario}>
              <p className={estilos.mensagemSucesso} role="status">
                {mensagemSucesso || 'Sua senha foi redefinida com sucesso.'}
              </p>
              <Link href="/Login" className={`big-button ${estilos.botaoEntrar}`}>
                Voltar para o Login
              </Link>
            </div>
          ) : (
            <form className={estilos.formulario} onSubmit={handleSubmit}>
              {etapa === 'solicitar' ? (
                <div className="form-group">
                  <h3>Email:</h3>
                  <div className={estilos.campoComIcone}>
                    <Mail className={estilos.iconeEsquerda} size={18} />
                    <input
                      type="email"
                      placeholder="Insira seu e-mail de redefinição"
                      className={`input-pill ${estilos.inputComIcone}`}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>
              ) : (
                <>
                  <p className={estilos.textoAjuda}>
                    Insira o token enviado para <strong>{email}</strong> e escolha uma nova senha.
                  </p>

                  <div className="form-group">
                    <h3>Token:</h3>
                    <div className={estilos.campoComIcone}>
                      <KeyRound className={estilos.iconeEsquerda} size={18} />
                      <input
                        type="text"
                        placeholder="Cole o token recebido por e-mail"
                        className={`input-pill ${estilos.inputComIcone}`}
                        value={token}
                        onChange={(event) => setToken(event.target.value)}
                        autoComplete="one-time-code"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <h3>Nova Senha:</h3>
                    <div className={estilos.campoComIcone}>
                      <Lock className={estilos.iconeEsquerda} size={18} />
                      <input
                        type="password"
                        placeholder="Digite sua nova senha"
                        className={`input-pill ${estilos.inputComIcone}`}
                        value={novaSenha}
                        onChange={(event) => setNovaSenha(event.target.value)}
                        autoComplete="new-password"
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              {mensagemSucesso && (
                <p className={estilos.mensagemSucesso} role="status">
                  {mensagemSucesso}
                </p>
              )}
              {mensagemErro && (
                <p className={estilos.mensagemErro} role="alert">
                  {mensagemErro}
                </p>
              )}

              <div className={estilos.acoesLogin}>
                {etapa === 'solicitar' ? (
                  solicitacaoEnviada ? (
                    <button
                      type="button"
                      className={`big-button ${estilos.botaoEntrar}`}
                      onClick={avancarParaToken}
                    >
                      Já Tenho o Token
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className={`big-button ${estilos.botaoEntrar}`}
                      disabled={enviando}
                    >
                      {enviando ? 'Enviando...' : 'Enviar'}
                    </button>
                  )
                ) : (
                  <>
                    <button
                      type="submit"
                      className={`big-button ${estilos.botaoEntrar}`}
                      disabled={enviando}
                    >
                      {enviando ? 'Redefinindo...' : 'Redefinir Senha'}
                    </button>
                    <button
                      type="button"
                      className={`big-button-voltar ${estilos.botaoSecundario}`}
                      onClick={voltarParaEmail}
                    >
                      Voltar e Alterar E-mail
                    </button>
                  </>
                )}
              </div>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
