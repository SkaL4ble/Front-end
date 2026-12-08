'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import { createPortal } from 'react-dom';
import { GraduationCap, X } from 'lucide-react';
import styles from './trilha.module.css';
import type {
  EloId,
  GameficacaoFuncionario,
  RecomendacaoGameficacao,
  TipoTicketGameficacao,
  UsuarioResumoTrilha,
} from '@/src/@types/gameficacao';
import {
  obterGameficacaoPorFuncionario,
  obterUsuarioTrilha,
} from '@/src/services/gameficacaoService';

type ModoTrilha = 'geral' | 'backend' | 'frontend';

interface RecompensaTrilha {
  titulo: string;
  descricao: string;
}

interface DivisaoElo {
  id: EloId;
  nome: string;
  icone: string;
  recompensas: RecompensaTrilha[];
  requisito: string;
  nivelMinimo: number;
}

const ICONES_ELO: Record<EloId, string> = {
  bronze: '/icon/badges/Bronze.svg',
  prata: '/icon/badges/Prata.svg',
  ouro: '/icon/badges/Ouro.svg',
  platina: '/icon/badges/Platina.svg',
};

const DIVISOES: DivisaoElo[] = [
  {
    id: 'bronze',
    nome: 'Bronze',
    icone: ICONES_ELO.bronze,
    requisito: 'Níveis 1–2 (0 a 249 XP)',
    nivelMinimo: 1,
    recompensas: [
      {
        titulo: 'Trilha Guiada de Fundamentos',
        descricao:
          'Acesso a uma trilha introdutória de cursos sobre lógica, Git e boas práticas de código.',
      },
      {
        titulo: 'Mentoria de Boas-Vindas',
        descricao:
          'Sessão de mentoria com um profissional sênior para montar seu plano de estudos inicial.',
      },
      {
        titulo: 'Biblioteca Técnica Essencial',
        descricao:
          'Seleção de materiais técnicos e e-books para consolidar os fundamentos da stack.',
      },
    ],
  },
  {
    id: 'prata',
    nome: 'Prata',
    icone: ICONES_ELO.prata,
    requisito: 'Níveis 3–5 (250 a 1.399 XP)',
    nivelMinimo: 3,
    recompensas: [
      {
        titulo: 'Vale Curso Online',
        descricao:
          'Auxílio de até R$ 150 para um curso online na plataforma de aprendizado de sua escolha.',
      },
      {
        titulo: 'Workshop Prático de Stack',
        descricao:
          'Vaga em um workshop prático interno focado em aprofundar a stack utilizada pelo time.',
      },
      {
        titulo: 'Vale Livro Técnico',
        descricao:
          'Auxílio de até R$ 150 na compra de um livro técnico da sua área de atuação.',
      },
    ],
  },
  {
    id: 'ouro',
    nome: 'Ouro',
    icone: ICONES_ELO.ouro,
    requisito: 'Níveis 6–8 (1.400 a 4.199 XP)',
    nivelMinimo: 6,
    recompensas: [
      {
        titulo: 'Mentoria Técnica 1:1',
        descricao:
          'Ciclo de mentorias individuais com especialistas para acelerar sua evolução técnica.',
      },
      {
        titulo: 'Bootcamp de Especialização',
        descricao:
          'Vaga em um bootcamp intensivo da sua trilha técnica, com estudo de caso real.',
      },
      {
        titulo: 'Plano de Estudos Personalizado',
        descricao:
          'Trilha de estudos customizada, com metas de aprendizado e acompanhamento periódico.',
      },
    ],
  },
  {
    id: 'platina',
    nome: 'Platina',
    icone: ICONES_ELO.platina,
    requisito: 'Níveis 9–10 (4.200+ XP • Máx. 6.000 XP)',
    nivelMinimo: 9,
    recompensas: [
      {
        titulo: 'Certificação Técnica Custeada',
        descricao:
          'Custeio integral de uma certificação oficial da sua área de atuação.',
      },
      {
        titulo: 'Programa de Especialização',
        descricao:
          'Acesso a um programa avançado de especialização com mentoria de referência no mercado.',
      },
      {
        titulo: 'Imersão em Conferência Técnica',
        descricao:
          'Participação custeada em uma conferência técnica para atualização e networking.',
      },
    ],
  },
];

const TEMAS_REMOVIDOS = ['docker', 'banco de dados', 'database', 'sql'];

function hashTexto(texto: string): number {
  let hash = 0;
  for (let i = 0; i < texto.length; i += 1) {
    hash = (hash * 31 + texto.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function escolherRecompensa(divisao: DivisaoElo, usuarioId: string): RecompensaTrilha {
  const opcoes = divisao.recompensas;
  if (opcoes.length === 0) {
    return { titulo: '', descricao: '' };
  }

  const indice = hashTexto(`${usuarioId}-${divisao.id}`) % opcoes.length;
  return opcoes[indice];
}

function contemTemaRemovido(...textos: (string | null | undefined)[]): boolean {
  return textos.some((texto) => {
    const normalizado = normalizarTexto(texto);
    return TEMAS_REMOVIDOS.some((tema) => normalizado.includes(tema));
  });
}

function resolverEloEProgresso(
  nivel: number,
  experiencia: number
): { eloId: EloId; progressoNoElo: number } {
  const xp = Math.max(0, experiencia);

  if (nivel >= 10 || xp >= 6000) {
    return { eloId: 'platina', progressoNoElo: 100 };
  }

  if (nivel >= 9 || xp >= 4200) {
    const progresso = Math.min(
      100,
      Math.max(0, Math.round(((xp - 4200) / (6000 - 4200)) * 100))
    );
    return { eloId: 'platina', progressoNoElo: progresso };
  }

  if (nivel >= 6 || xp >= 1400) {
    const progresso = Math.min(
      100,
      Math.max(0, Math.round(((xp - 1400) / (4200 - 1400)) * 100))
    );
    return { eloId: 'ouro', progressoNoElo: progresso };
  }

  if (nivel >= 3 || xp >= 250) {
    const progresso = Math.min(
      100,
      Math.max(0, Math.round(((xp - 250) / (1400 - 250)) * 100))
    );
    return { eloId: 'prata', progressoNoElo: progresso };
  }

  const progresso = Math.min(
    100,
    Math.max(0, Math.round((xp / 250) * 100))
  );
  return { eloId: 'bronze', progressoNoElo: progresso };
}

const TRILHAS_FIXAS: { id: ModoTrilha; label: string }[] = [
  { id: 'geral', label: 'Trilha Geral' },
  { id: 'backend', label: 'Back-End' },
  { id: 'frontend', label: 'Front-End' },
];

function normalizarTexto(texto?: string | null): string {
  return (texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function encontrarTipoCorrespondente(
  tiposTicket: TipoTicketGameficacao[],
  chave: Exclude<ModoTrilha, 'geral'>
): TipoTicketGameficacao | null {
  if (chave === 'backend') {
    return (
      tiposTicket.find((t) => {
        const n = normalizarTexto(t.nomeTipoTicket);
        return n === 'backend' || n === 'back-end' || n.includes('back');
      }) ?? null
    );
  }

  return (
    tiposTicket.find((t) => {
      const n = normalizarTexto(t.nomeTipoTicket);
      return n === 'frontend' || n === 'front-end' || n.includes('front');
    }) ?? null
  );
}

export default function TrilhaFuncionarioPage() {
  const params = useParams();
  const searchParams = useSearchParams();

  const usuarioId = useMemo(() => {
    const paramId =
      (typeof params?.id === 'string' && params.id) ||
      (typeof params?.usuarioId === 'string' && params.usuarioId) ||
      null;

    const queryId =
      searchParams.get('usuarioId') || searchParams.get('id') || null;

    return paramId || queryId || '';
  }, [params, searchParams]);

  const [gameficacao, setGameficacao] = useState<GameficacaoFuncionario | null>(null);
  const [usuario, setUsuario] = useState<UsuarioResumoTrilha | null>(null);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  const [trilhaAtiva, setTrilhaAtiva] = useState<ModoTrilha>('geral');
  const [eloSelecionadoId, setEloSelecionadoId] = useState<EloId>('bronze');
  const [modalAberto, setModalAberto] = useState<boolean>(false);

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      if (!usuarioId) {
        if (ativo) {
          setErro('Informe o ID do funcionário na rota ou query (?usuarioId=...).');
          setCarregando(false);
        }
        return;
      }

      setCarregando(true);
      setErro(null);

      try {
        const [dadosGameficacao, dadosUsuario] = await Promise.all([
          obterGameficacaoPorFuncionario(usuarioId),
          obterUsuarioTrilha(usuarioId).catch(() => null),
        ]);

        if (!ativo) return;

        setGameficacao(dadosGameficacao);
        setUsuario(dadosUsuario);
        setTrilhaAtiva('geral');

        const { eloId } = resolverEloEProgresso(
          dadosGameficacao.nivelGeral,
          dadosGameficacao.experienciaTotal
        );
        setEloSelecionadoId(eloId);
      } catch (err: unknown) {
        if (!ativo) return;
        const mensagem =
          err instanceof Error
            ? err.message
            : 'Não foi possível carregar os dados de gameficação do funcionário.';
        setErro(mensagem);
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, [usuarioId]);

  const tiposTicket = gameficacao?.tiposTicket ?? [];
  const recomendacoes = gameficacao?.recomendacoes ?? [];

  const trilhaAtualInfo = useMemo(() => {
    const aba = TRILHAS_FIXAS.find((t) => t.id === trilhaAtiva) ?? TRILHAS_FIXAS[0];

    if (!gameficacao || trilhaAtiva === 'geral') {
      return {
        id: 'geral' as ModoTrilha,
        titulo: aba.label,
        nivel: gameficacao?.nivelGeral ?? 1,
        experiencia: gameficacao?.experienciaTotal ?? 0,
        afinidadeMedia: null as number | null,
        numeroAtribuicoes: null as number | null,
        tipoTicketId: null as number | null,
      };
    }

    const tipoMatch = encontrarTipoCorrespondente(tiposTicket, trilhaAtiva);

    if (tipoMatch) {
      return {
        id: trilhaAtiva,
        titulo: `Trilha ${tipoMatch.nomeTipoTicket}`,
        nivel: tipoMatch.nivelTipoTicket,
        experiencia: tipoMatch.experienciaTipoTicket,
        afinidadeMedia: tipoMatch.afinidadeMedia,
        numeroAtribuicoes: tipoMatch.numeroAtribuicoes,
        tipoTicketId: tipoMatch.tipoTicketId,
      };
    }

    return {
      id: trilhaAtiva,
      titulo: `Trilha ${aba.label}`,
      nivel: 1,
      experiencia: 0,
      afinidadeMedia: null as number | null,
      numeroAtribuicoes: 0,
      tipoTicketId: null as number | null,
    };
  }, [trilhaAtiva, gameficacao, tiposTicket]);

  const recomendacoesFiltradas: RecomendacaoGameficacao[] = useMemo(() => {
    if (trilhaAtualInfo.tipoTicketId !== null) {
      return recomendacoes.filter(
        (rec) => rec.tipoTicketId === trilhaAtualInfo.tipoTicketId
      );
    }

    if (trilhaAtiva !== 'geral') {
      return recomendacoes.filter((rec) =>
        normalizarTexto(rec.nomeTipoTicket).includes(trilhaAtiva)
      );
    }

    return recomendacoes;
  }, [recomendacoes, trilhaAtualInfo.tipoTicketId, trilhaAtiva]);

  const { eloId: eloAtualId, progressoNoElo: progressoNoEloAtual } = useMemo(
    () =>
      resolverEloEProgresso(
        trilhaAtualInfo.nivel,
        trilhaAtualInfo.experiencia
      ),
    [trilhaAtualInfo.nivel, trilhaAtualInfo.experiencia]
  );

  useEffect(() => {
    setEloSelecionadoId(eloAtualId);
  }, [eloAtualId, trilhaAtiva]);

  useEffect(() => {
    if (!modalAberto) return;

    const aoPressionarEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalAberto(false);
      }
    };

    document.addEventListener('keydown', aoPressionarEsc);
    return () => document.removeEventListener('keydown', aoPressionarEsc);
  }, [modalAberto]);

  const nomeExibicao = usuario?.nomeUsuario || 'Funcionário';

  const indiceEloAtual = useMemo(
    () => DIVISOES.findIndex((d) => d.id === eloAtualId),
    [eloAtualId]
  );

  const eloAtual = DIVISOES[indiceEloAtual] ?? DIVISOES[0];
  const proximoElo = DIVISOES[indiceEloAtual + 1] ?? null;

  const eloSelecionado = useMemo(
    () => DIVISOES.find((d) => d.id === eloSelecionadoId) ?? eloAtual,
    [eloSelecionadoId, eloAtual]
  );

  const recompensaSelecionada = useMemo(
    () => escolherRecompensa(eloSelecionado, usuarioId),
    [eloSelecionado, usuarioId]
  );

  const tiposTicketExibidos = useMemo(
    () => tiposTicket.filter((tipo) => !contemTemaRemovido(tipo.nomeTipoTicket)),
    [tiposTicket]
  );

  const recomendacoesExibidas = useMemo(
    () =>
      recomendacoesFiltradas
        .filter((rec) => !contemTemaRemovido(rec.nomeTipoTicket))
        .map((rec) => ({
          ...rec,
          trilhas: (rec.trilhas ?? []).filter(
            (trilha) => !contemTemaRemovido(trilha.nomeTrilha, trilha.descricao)
          ),
        })),
    [recomendacoesFiltradas]
  );

  const percentualBarra = useMemo(() => {
    const total = DIVISOES.length;
    if (total === 0 || indiceEloAtual < 0) return 0;

    const passoColuna = 100 / total;
    const centroAtual = passoColuna * indiceEloAtual + passoColuna / 2;

    if (!proximoElo) {
      return 100;
    }

    const avanco =
      (Math.min(100, Math.max(0, progressoNoEloAtual)) / 100) * passoColuna;
    return centroAtual + avanco;
  }, [indiceEloAtual, proximoElo, progressoNoEloAtual]);

  const indiceSelecionado = DIVISOES.findIndex((d) => d.id === eloSelecionado.id);
  const eloSelecionadoAlcancado = indiceSelecionado <= indiceEloAtual;

  if (carregando) {
    return (
      <div className={styles.pageWrapper}>
        <header className='header-projetos'>
          <h1>Carregando trilha...</h1>
        </header>
      </div>
    );
  }

  if (erro || !gameficacao) {
    return (
      <div className={styles.pageWrapper}>
        <header className='header-projetos'>
          <h1>Trilha de {nomeExibicao}</h1>
        </header>
        <section className={`container-25op ${styles.eloContainer}`}>
          <p>{erro ?? 'Nenhum dado de gameficação encontrado para este funcionário.'}</p>
        </section>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <header className='header-projetos'>
        <h1>
          {trilhaAtualInfo.titulo} de {nomeExibicao}
        </h1>
      </header>

      <div className={styles.trilhasBar}>
        {TRILHAS_FIXAS.map((trilha) => {
          const ativa = trilha.id === trilhaAtiva;
          return (
            <button
              key={trilha.id}
              type='button'
              onClick={() => setTrilhaAtiva(trilha.id)}
              className={`${styles.trilhaTabBtn} ${ativa ? styles.trilhaTabActive : ''}`}
            >
              {trilha.label}
            </button>
          );
        })}
      </div>

      <section className={`container-25op ${styles.eloContainer} panel-enter`}>
        <div className={styles.topRow}>
          <div className={styles.eloSummary}>
            <p className={styles.eloGreeting}>
              {nomeExibicao}, o elo atual em {trilhaAtualInfo.titulo} é:
            </p>

            <div className={styles.currentEloShowcase}>
              <img
                src={eloAtual.icone}
                alt={`Elo ${eloAtual.nome}`}
                className={styles.currentEloImg}
              />
              <span className={styles.eloBigName}>{eloAtual.nome}</span>
            </div>

            <p className={styles.eloNextHint}>
              {proximoElo ? (
                <>
                  <strong>{progressoNoEloAtual}% concluído</strong> rumo à divisão{' '}
                  <strong>{proximoElo.nome}</strong>.
                </>
              ) : (
                <strong>Elo máximo desta trilha alcançado!</strong>
              )}
            </p>
          </div>

          <aside className={styles.selectedRewardCard}>
            <div className={styles.selectedCardHeader}>
              <span className={styles.selectedTag}>Divisão {eloSelecionado.nome}</span>

              {eloSelecionadoAlcancado ? (
                <span className={styles.statusDoneText}>Divisão alcançada ✓</span>
              ) : (
                <span className={styles.statusLockedBadge}>Divisão bloqueada</span>
              )}
            </div>

            <div className={styles.selectedCardBody}>
              <h2 className={styles.selectedRewardTitle}>{recompensaSelecionada.titulo}</h2>
              <p className={styles.selectedRewardDesc}>
                {recompensaSelecionada.descricao}
              </p>
            </div>

            <div className={styles.selectedCardFooter}>
              <strong>Requisito:</strong>
              <span>{eloSelecionado.requisito}</span>
            </div>
          </aside>
        </div>

        <div className={styles.trackArea}>
          <div className={styles.trackHeaderRow}>
            <h2 className={styles.trackHeading}>
              Nível {trilhaAtualInfo.nivel} • {trilhaAtualInfo.experiencia} XP
              {trilhaAtualInfo.afinidadeMedia !== null
                ? ` • Afinidade ${trilhaAtualInfo.afinidadeMedia}%`
                : ''}
            </h2>

            <button
              type='button'
              onClick={() => setModalAberto(true)}
              className={styles.modalTriggerBtn}
            >
              Ver Progresso e Recomendações
            </button>
          </div>

          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${Math.min(100, Math.max(0, percentualBarra))}%` }}
            />

            <div className={styles.milestonesOverlay} aria-hidden='true'>
              {DIVISOES.map((divisao, index) => {
                const alcancado = index <= indiceEloAtual;
                const atual = divisao.id === eloAtual.id;

                return (
                  <div key={divisao.id} className={styles.dotCell}>
                    <span
                      className={`${styles.milestoneIndicator} ${
                        atual
                          ? styles.dotCurrent
                          : alcancado
                          ? styles.dotUnlocked
                          : styles.dotLocked
                      }`}
                    >
                      {atual ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='currentColor'
                          className={styles.currentPinIcon}
                        >
                          <path d='M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z' />
                        </svg>
                      ) : alcancado ? (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='3'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                          className={styles.checkIcon}
                        >
                          <polyline points='20 6 9 17 4 12' />
                        </svg>
                      ) : (
                        <svg
                          viewBox='0 0 24 24'
                          fill='currentColor'
                          className={styles.lockIcon}
                        >
                          <path d='M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z' />
                        </svg>
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={styles.milestonesLabelsGrid}>
            {DIVISOES.map((divisao, index) => {
              const alcancado = index <= indiceEloAtual;
              const selecionado = divisao.id === eloSelecionado.id;

              return (
                <button
                  key={divisao.id}
                  type='button'
                  onClick={() => setEloSelecionadoId(divisao.id)}
                  className={`${styles.milestoneItem} ${
                    alcancado ? styles.itemUnlocked : styles.itemLocked
                  } ${selecionado ? styles.itemSelected : ''}`}
                >
                  <span className={styles.eloTierTitle}>{divisao.nome}</span>

                  <img
                    src={divisao.icone}
                    alt={divisao.nome}
                    className={styles.eloEmblemImg}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {modalAberto &&
        createPortal(
          <div
            className={styles.modalBackdrop}
            role='dialog'
            aria-modal='true'
            aria-labelledby='titulo-modal-trilha'
            onClick={() => setModalAberto(false)}
          >
            <div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <GraduationCap
                    size={24}
                    strokeWidth={2.2}
                    className={styles.modalHeaderIcon}
                    aria-hidden='true'
                  />
                  <h2 id='titulo-modal-trilha' className={styles.modalTitle}>
                    Detalhes da Trilha • {nomeExibicao}
                  </h2>
                </div>
                <button
                  type='button'
                  onClick={() => setModalAberto(false)}
                  className={styles.modalCloseBtn}
                  aria-label='Fechar modal'
                >
                  <X size={18} strokeWidth={2.4} aria-hidden='true' />
                </button>
              </div>

              <div className={styles.modalBody}>
                <section className={styles.modalSection}>
                  <h3 className={styles.modalSubtitle}>Progresso por Tipo de Ticket</h3>

                  {tiposTicketExibidos.length === 0 ? (
                    <p className={styles.modalEmptyText}>
                      Nenhum tipo de ticket com progresso registrado.
                    </p>
                  ) : (
                    <div className={styles.statsGrid}>
                      {tiposTicketExibidos.map((tipo) => (
                        <article key={tipo.tipoTicketId} className={styles.statCard}>
                          <h4 className={styles.statCardTitle}>{tipo.nomeTipoTicket}</h4>
                          <p className={styles.statMeta}>
                            Nível {tipo.nivelTipoTicket} • {tipo.experienciaTipoTicket} XP
                          </p>
                          <p className={styles.statMeta}>
                            Afinidade {tipo.afinidadeMedia}% • {tipo.numeroAtribuicoes}{' '}
                            atribuições
                          </p>
                        </article>
                      ))}
                    </div>
                  )}
                </section>

                <section className={styles.modalSection}>
                  <h3 className={styles.modalSubtitle}>Recomendações da Trilha</h3>

                  {recomendacoesExibidas.length === 0 ? (
                    <p className={styles.modalEmptyText}>
                      Nenhuma recomendação pendente para esta trilha no momento.
                    </p>
                  ) : (
                    <div className={styles.recList}>
                      {recomendacoesExibidas.map((rec, index) => (
                        <article
                          key={`${rec.tipoTicketId}-${index}`}
                          className={styles.recCard}
                        >
                          <div className={styles.recHeader}>
                            <strong className={styles.recTitulo}>
                              {rec.nomeTipoTicket}
                            </strong>
                            <div className={styles.recBadges}>
                              <span className={styles.recBadge}>
                                Nível {rec.nivelAtual}
                              </span>
                              <span className={styles.recBadge}>
                                {rec.quantidadeTicketsRelacionados} ticket(s)
                              </span>
                              <span className={styles.recBadge}>
                                {rec.quantidadeProjetosRelacionados} projeto(s)
                              </span>
                              <span className={styles.recBadge}>
                                Demanda {rec.pontuacaoDemanda}
                              </span>
                            </div>
                          </div>

                          {rec.trilhas.length > 0 && (
                            <ul className={styles.recTrilhaList}>
                              {rec.trilhas.map((trilha) => (
                                <li
                                  key={trilha.trilhaTreinamentoId}
                                  className={styles.recTrilhaItem}
                                >
                                  <strong>{trilha.nomeTrilha}</strong> (Nível{' '}
                                  {trilha.nivel})
                                  {trilha.descricao ? ` — ${trilha.descricao}` : ''}
                                </li>
                              ))}
                            </ul>
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}