import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/context/AuthContext';

export function useLogin() {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [carregandoGitHub, setCarregandoGitHub] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');

  const { login, loading } = useAuth();
  const router = useRouter();

  const alternarMostrarSenha = useCallback(() => {
    setMostrarSenha((prev) => !prev);
  }, []);

  const handleLoginGitHub = useCallback(() => {
    const clientId = process.env.NEXT_PUBLIC_GITHUB_CLIENT_ID;
    if (!clientId) {
      setErro('Login com GitHub não está configurado.');
      return;
    }

    setErro('');
    setCarregandoGitHub(true);

    const redirectUri = `${window.location.origin}/github/Callback`;
    const scope = 'read:user user:email';

    window.location.href = `https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&scope=${encodeURIComponent(scope)}`;
  }, []);

  const autenticar = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (enviando) return;

      setErro('');
      setEnviando(true);

      try {
        await login({ email, senha });
        router.replace('/ListaProjetos');
      } catch (error) {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível realizar o login.'
        );
      } finally {
        setEnviando(false);
      }
    },
    [email, senha, login, router, enviando]
  );

  return {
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
  };
}