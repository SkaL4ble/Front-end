'use client';

import React from 'react';
import Link from 'next/link';
import { KeyRound, Lock, Mail } from 'lucide-react';
import estilos from './redefinir.module.css';
import { useRecuperarSenha } from '@/src/hooks/authHooks/useRecuperarSenha';


export default function RecuperarSenhaPage() {
  const {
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
  } = useRecuperarSenha();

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
          <h1 className={estilos.tituloLogin}>{tituloPagina}</h1>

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
                  <div className={estilos.acoesLinha}>
                    <Link
                      href="/Login"
                      className={`big-button-voltar ${estilos.botaoVoltar}`}
                    >
                      Voltar
                    </Link>
                    {solicitacaoEnviada ? (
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
                    )}
                  </div>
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