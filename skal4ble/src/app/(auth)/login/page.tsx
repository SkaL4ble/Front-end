'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import estilos from './login.module.css';
import { useAuth } from '@/src/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const { login, loading } = useAuth();

  const [email, setEmail] = useState<string>("");
  const [senha, setSenha] = useState<string>("");
  const [erro, setErro] = useState("");

  const router = useRouter();

  const handleLoginGitHub = () => {
    const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID;
    if (!clientId) {
      setErro("Login com GitHub não está configurado.");
      return;
    }

    const redirectUri = `${window.location.origin}/github/callback`;
    const scope = "read:user user:email";

    const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}`;

    window.location.href = githubAuthUrl;
  };

  async function autenticar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      await login({ email, senha });
      router.replace("/ListaProjetos");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível realizar o login."
      );
    }
  }

  return (
    <main>
      {/* Painel Esquerdo: Boas-vindas e Marca */}
      <section className={estilos.painelLogo}>
        <div className={estilos.overlayConteudo}>
          <p className={estilos.rotuloBoasVindas}>Bem</p>
          <p className={estilos.rotuloBoasVindas}>vindo(a) ao</p>
          <h1 className={estilos.tituloDestaque}>SkaL4ble!</h1>
        </div>
      </section>

      {/* Painel Direito: Formulário de Login */}
      <section className={estilos.painelFormulario}>
        <div className={estilos.caixaLogin}>
          <h1 className={estilos.tituloLogin}>Login</h1>

          <form className={estilos.formulario} onSubmit={autenticar}>
            {/* Campo Email */}
            <div className="form-group">
              <h3>Email:</h3>
              <div className={estilos.campoComIcone}>
                <Mail className={estilos.iconeEsquerda} size={18} />
                <input
                  type="email"
                  placeholder="email@email.com"
                  className={`input-pill ${estilos.inputComIcone}`}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Campo Senha */}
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
                  onClick={() => setMostrarSenha((prev) => !prev)}
                  className={estilos.botaoOlho}
                  aria-label="Mostrar ou ocultar senha"
                >
                  {mostrarSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {erro && <p>{erro}</p>}
            {/* Ações */}
            <div className={estilos.acoesLogin}>
              <button type="submit" className={`big-button ${estilos.botaoEntrar}`} disabled={loading}>
                Entrar
              </button>

              <Link href="/recuperar-senha" className={estilos.linkRecuperarSenha}>
                Esqueceu sua senha?
              </Link>
            </div>
          </form>

          <button
            type="button"
            onClick={handleLoginGitHub}
            className="px-4 py-2 bg-zinc-900 text-white rounded-md hover:bg-zinc-800"
          >
            Entrar com GitHub
          </button>
        </div>
      </section>
    </main>
  );
}
