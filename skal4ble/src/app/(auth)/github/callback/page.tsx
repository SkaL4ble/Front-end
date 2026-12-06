'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/src/context/AuthContext';

export default function GitHubCallbackPage() {
  const router = useRouter();
  const { loginGitHub } = useAuth();
  const [erro, setErro] = useState<string | null>(null);


 useEffect(() => {

const code = new URLSearchParams(window.location.search).get("code");

const oauthError = new URLSearchParams(window.location.search).get("error");

if (oauthError || !code) {

setErro("O login com GitHub foi cancelado ou não retornou um código válido.");
return;
}

loginGitHub(code)

.then(() => router.replace("/ListaProjetos"))

.catch((error: unknown) => {

setErro(error instanceof Error ? error.message : "Não foi possível entrar com o GitHub.");

});

}, [loginGitHub, router]);



  const isError = Boolean(erro);

  const accentColor = isError ? 'var(--roxo-escuro2)' : 'var(--roxo-escuro1)';
  const badgeBg = isError
    ? 'rgba(73, 4, 153, 0.12)'
    : 'rgba(57, 12, 136, 0.12)';
  const badgeBorder = isError
    ? 'rgba(110, 14, 220, 0.35)'
    : 'rgba(57, 12, 136, 0.3)';

  return (
    <section className="min-h-screen w-full flex items-center justify-center p-6">
      <div
        className="panel-enter relative overflow-hidden flex flex-col items-center text-center max-w-lg w-full p-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(255, 253, 244, 0.80) 50%, rgba(188, 177, 248, 0.80) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderRadius: 'var(--borda)',
          boxShadow: 'var(--sombra)',
          color: 'var(--preto)',
        }}
      >
        {/* Marca d'água da logo adaptada para o fundo claro */}
        <img
          src="/svg/LogoPreta.svg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-8 -right-8 w-56 opacity-[0.08]"
        />

        <span
          className="text-xs font-bold uppercase tracking-[0.25em] px-3 py-1 rounded-full mb-4"
          style={{
            fontFamily: 'var(--font-sansation), system-ui, sans-serif',
            backgroundColor: badgeBg,
            color: accentColor,
            border: `1px solid ${badgeBorder}`,
          }}
        >
          {isError ? 'Falha na Autenticação' : 'Autenticação GitHub'}
        </span>

        {isError ? (
          <>
            <h1
              className="text-6xl md:text-7xl font-bold tracking-tight mb-2 not-italic"
              style={{
                fontFamily: 'var(--font-chakra-petch), system-ui, sans-serif',
                color: 'var(--roxo-escuro2)',
              }}
            >
              Erro
            </h1>

            <h2
              className="text-xl md:text-2xl font-bold mb-3 not-italic"
              style={{ color: 'var(--preto)' }}
            >
              Falha no login com GitHub
            </h2>

            <p
              className="text-sm md:text-base mb-6 max-w-md leading-relaxed opacity-85"
              style={{
                fontFamily: 'var(--font-sansation), system-ui, sans-serif',
                color: 'var(--preto)',
              }}
            >
              {erro}
            </p>

            <div className="w-full flex items-center justify-center z-10 mt-2">
              <Link
                href="/Login"
                className="big-button flex items-center justify-center font-bold text-center no-underline"
                style={{
                  color: 'var(--branco)',
                  width: '68%',
                  minWidth: '13rem',
                  padding: '0.6rem 1.5rem',
                }}
              >
                Voltar para o Login
              </Link>
            </div>
          </>
        ) : (
          <div
            className="flex flex-col items-center z-10"
            role="status"
            aria-live="polite"
          >
            <div
              className="w-12 h-12 rounded-full border-4 animate-spin mb-5 mt-2"
              style={{
                borderColor: 'rgba(57, 12, 136, 0.18)',
                borderTopColor: 'var(--roxo-escuro1)',
              }}
              aria-hidden="true"
            />

            <h1
              className="text-2xl md:text-3xl font-bold mb-3 not-italic"
              style={{
                fontFamily: 'var(--font-chakra-petch), system-ui, sans-serif',
                color: 'var(--roxo-escuro1)',
              }}
            >
              Conectando ao GitHub
            </h1>

            <p
              className="text-sm md:text-base max-w-md leading-relaxed opacity-85"
              style={{
                fontFamily: 'var(--font-sansation), system-ui, sans-serif',
                color: 'var(--preto)',
              }}
            >
              Validando sua conta do GitHub e preparando seu acesso ao SkaL4ble...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}