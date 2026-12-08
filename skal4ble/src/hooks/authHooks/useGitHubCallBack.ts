
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/context/AuthContext';

export function useGitHubCallback() {
  const router = useRouter();
  const { loginGitHub } = useAuth();
  const [erro, setErro] = useState<string | null>(null);

  const requisicaoIniciada = useRef(false);

  useEffect(() => {
    if (requisicaoIniciada.current) return;

    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    const oauthError = params.get('error');

    if (oauthError || !code) {
      setErro(
        'O login com GitHub foi cancelado ou não retornou um código válido.'
      );
      return;
    }

    requisicaoIniciada.current = true;

    loginGitHub(code)
      .then(() => router.replace('/ListaProjetos'))
      .catch((error: unknown) => {
        setErro(
          error instanceof Error
            ? error.message
            : 'Não foi possível entrar com o GitHub.'
        );
      });
  }, [loginGitHub, router]);

  return {
    erro,
    isError: Boolean(erro),
  };
}
