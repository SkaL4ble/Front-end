'use client';

import React from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import estilos from './login.module.css';
import { useLogin } from '@/src/hooks/authHooks/useLogin';

function IconeGitHub({ tamanho = 20 }: { tamanho?: number }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function LoginPage() {
  const {
    mostrarSenha,
    alternarMostrarSenha,
    carregandoGitHub,
    enviando,
    email,
    setEmail,
    senha,
    setSenha,
    erro,
    loading,
    handleLoginGitHub,
    autenticar,
  } = useLogin();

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
          <h1 className={estilos.tituloLogin}>Login</h1>

          <form className={estilos.formulario} onSubmit={autenticar}>
            <div className="form-group">
              <h3>Email:</h3>
              <div className={estilos.campoComIcone}>
                <Mail className={estilos.iconeEsquerda} size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@email.com"
                  className={`input-pill ${estilos.inputComIcone}`}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <h3>Senha:</h3>
              <div className={estilos.campoComIcone}>
                <Lock className={estilos.iconeEsquerda} size={18} />
                <input
                  type={mostrarSenha ? 'text' : 'password'}
                  placeholder="••••••••••••"
                  className={`input-pill ${estilos.inputComIcone} ${estilos.inputSenha}`}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={alternarMostrarSenha}
                  className={estilos.botaoOlho}
                  aria-label="Mostrar ou ocultar senha"
                >
                  {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <div className={estilos.linhaRecuperarSenha}>
                <Link
                  href="/RedefinirSenha"
                  className={estilos.linkRecuperarSenha}
                >
                  Esqueceu Sua Senha?
                </Link>
              </div>
            </div>

            {erro && (
              <p className={estilos.mensagemErro} role="alert">
                {erro}
              </p>
            )}

            <div className={estilos.acoesLogin}>
              <button
                type="submit"
                className={`big-button ${estilos.botaoEntrar}`}
                disabled={loading || enviando}
                aria-busy={enviando}
              >
                {enviando && (
                  <span className={estilos.spinner} aria-hidden="true" />
                )}
                {enviando ? 'Entrando...' : 'Entrar'}
              </button>
            </div>
          </form>

          <div className={estilos.divisor} role="separator" aria-label="ou">
            ou
          </div>

          <button
            type="button"
            onClick={handleLoginGitHub}
            disabled={carregandoGitHub}
            className={estilos.botaoGitHub}
          >
            {carregandoGitHub ? (
              <span className={estilos.spinner} aria-hidden="true" />
            ) : (
              <IconeGitHub />
            )}
            {carregandoGitHub ? 'Conectando...' : 'Entrar com GitHub'}
          </button>
        </div>
      </section>
    </main>
  );
}