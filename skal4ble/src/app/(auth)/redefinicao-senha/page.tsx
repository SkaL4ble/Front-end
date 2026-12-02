'use client';

import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { Mail } from 'lucide-react';
import { useSolicitacaoRedefinicao } from '@/src/hooks/redefinir-senha';
import estilos from './redefinir.module.css';

export default function RedefinirSenhaPage() {
  const [email, setEmail] = useState('');
  const { enviando, mensagemSucesso, mensagemErro, solicitar } =
    useSolicitacaoRedefinicao();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await solicitar({ email: email.trim() });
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
          <h1 className={estilos.tituloLogin}>Redefinir Senha</h1>

          <form className={estilos.formulario} onSubmit={handleSubmit}>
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
              <button
                type="submit"
                className={`big-button ${estilos.botaoEntrar}`}
                disabled={enviando}
              >
                {enviando ? 'Enviando...' : 'Enviar'}
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
