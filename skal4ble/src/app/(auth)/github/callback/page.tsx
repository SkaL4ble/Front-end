"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/src/context/AuthContext";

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

  if (erro) {
    return (
      <main className="flex min-h-screen items-center justify-center p-6">
        <section className="max-w-md text-center">
          <h1 className="mb-3 text-xl font-bold">Falha no login com GitHub</h1>
          <p className="mb-5">{erro}</p>
          <button className="big-button" onClick={() => router.replace("/login")}>
            Voltar para o login
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <p>Validando sua conta do GitHub...</p>
    </main>
  );
}
