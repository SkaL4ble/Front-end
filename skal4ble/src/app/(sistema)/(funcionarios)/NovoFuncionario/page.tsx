"use client";

import React from "react";
import { User, Mail, Briefcase, GraduationCap } from "lucide-react";
import { InitialsAvatar } from "@/src/components/ui/avatar/InitialsAvatar";
import { CustomDatePicker } from "@/src/components/ui/date/CustomDatePicker";
import CustomSelect from "@/src/components/ui/select/CustomSelect";
import styles from "./NF.module.css";
import { useCadastroFuncionarios } from "@/src/hooks/funcionarioHooks/useCadastro";

function GithubIcon({
  size = 18,
  className,
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export default function CadastroFuncionarios() {
  const {
    nomePreview,
    setNomePreview,
    dataAdmissao,
    setDataAdmissao,
    atuacaoSelecionada,
    setAtuacaoSelecionada,
    cargoSelecionado,
    setCargoSelecionado,
    aptoSelecionado,
    setAptoSelecionado,
    isLoading,
    opcoesAtuacao,
    opcoesCargo,
    opcoesApto,
    salvarUsuario,
    voltar,
  } = useCadastroFuncionarios();

  return (
    <>
      <header className={`header-form ${styles.formWrapperHeader}`}>
        <h1>Novo Funcionário</h1>
      </header>

      <form
        onSubmit={salvarUsuario}
        className={`form-card flex-1 panel-enter ${styles.formWrapper}`}
      >
        {/* SEÇÃO 1: DADOS PESSOAIS E GITHUB */}
        <section className="form-section-card">
          <div className="form-section-header">
            <User size={18} strokeWidth={2.3} className="form-section-icon" />
            <h3>Dados</h3>
          </div>

          <div className="form-section-grid-2">
            <div className="form-group">
              <label htmlFor="nome" className="form-field-label">
                Nome <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <User
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />

                <input
                  id="nome"
                  type="text"
                  name="nome"
                  placeholder="Nome completo"
                  className="input-card has-icon"
                  value={nomePreview}
                  onChange={(event) => setNomePreview(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="emailPessoal" className="form-field-label">
                E-mail Pessoal <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <Mail
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />

                <input
                  id="emailPessoal"
                  type="email"
                  name="emailPessoal"
                  placeholder="exemplo@email.com"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="githubUser" className="form-field-label">
                Nome do GitHub <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <GithubIcon size={16} className="input-leading-icon" />

                <input
                  id="githubUser"
                  type="text"
                  name="githubUser"
                  placeholder="ex.: kevssiamilena"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="githubEmail" className="form-field-label">
                E-mail do GitHub <span className="required-mark">*</span>
              </label>

              <div className="input-with-icon">
                <Mail
                  size={16}
                  strokeWidth={2}
                  className="input-leading-icon"
                />

                <input
                  id="githubEmail"
                  type="email"
                  name="githubEmail"
                  placeholder="ex.: user@github.com"
                  className="input-card has-icon"
                  required
                />
              </div>
            </div>
          </div>
        </section>

        {/* SEÇÃO 2: INFORMAÇÕES PROFISSIONAIS E REGISTRO */}
        <div className="form-sections-row">
          <section className="form-section-card">
            <div className="form-section-header">
              <Briefcase
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>Informações Profissionais</h3>
            </div>

            <div className="form-section-grid-2">
              <div className="form-group">
                <label htmlFor="atuacao" className="form-field-label">
                  Atuação <span className="required-mark">*</span>
                </label>

                <CustomSelect
                  id="atuacao"
                  name="atuacao"
                  options={opcoesAtuacao}
                  value={atuacaoSelecionada}
                  onChange={setAtuacaoSelecionada}
                  placeholder="Selecione"
                  dropdownTitle="Atuação"
                />
              </div>

              <div className="form-group">
                <label htmlFor="cargo" className="form-field-label">
                  Cargo <span className="required-mark">*</span>
                </label>

                <CustomSelect
                  id="cargo"
                  name="cargo"
                  options={opcoesCargo}
                  value={cargoSelecionado}
                  onChange={setCargoSelecionado}
                  placeholder="Selecione"
                  dropdownTitle="Cargo"
                />
              </div>
            </div>
          </section>

          <section className="form-section-card">
            <div className="form-section-header">
              <GraduationCap
                size={18}
                strokeWidth={2.3}
                className="form-section-icon"
              />
              <h3>Ensino e Registro</h3>
            </div>

            <div className="form-section-grid-2">
              <div className="form-group">
                <label htmlFor="dataAdmissao" className="form-field-label">
                  Data de Admissão <span className="required-mark">*</span>
                </label>

                <CustomDatePicker
                  id="dataAdmissao"
                  name="dataAdmissao"
                  value={dataAdmissao}
                  onChange={setDataAdmissao}
                  placeholder="dd/mm/aaaa"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="aptoAEnsinar" className="form-field-label">
                  Apto a Ensinar <span className="required-mark">*</span>
                </label>

                <CustomSelect
                  id="aptoAEnsinar"
                  name="aptoAEnsinar"
                  options={opcoesApto}
                  value={aptoSelecionado}
                  onChange={setAptoSelecionado}
                  placeholder="Selecione"
                  dropdownTitle="Apto a Ensinar"
                />
              </div>
            </div>
          </section>
        </div>

        {/* SEÇÃO 3: AVATAR DO FUNCIONÁRIO */}
        <section className="form-section-card">
          <div className="form-section-header">
            <User size={18} strokeWidth={2.3} className="form-section-icon" />
            <h3>Avatar do Funcionário</h3>
          </div>

          <div className={styles.avatarPreview}>
            <InitialsAvatar
              nome={nomePreview}
              seed={nomePreview || "novo-funcionario"}
              tamanho={96}
            />

            <div className={styles.avatarPreviewInfo}>
              <span className={styles.avatarPreviewNome}>
                {nomePreview.trim() || "Nome do funcionário"}
              </span>

              <span className={styles.avatarPreviewHint}>
                O avatar é gerado automaticamente com as iniciais do nome
                informado.
              </span>
            </div>
          </div>
        </section>

        {/* RODAPÉ DE AÇÕES */}
        <div className="form-actions-start">
          <button
            type="button"
            onClick={voltar}
            className="big-button-voltar"
            disabled={isLoading}
          >
            Voltar
          </button>

          <button type="submit" className="big-button" disabled={isLoading}>
            {isLoading ? "Cadastrando..." : "Cadastrar"}
          </button>
        </div>
      </form>
    </>
  );
}