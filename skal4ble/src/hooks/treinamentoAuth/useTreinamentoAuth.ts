'use client';

import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import type {
  EloId,
  GameficacaoFuncionario,
  RecomendacaoGameficacao,
  TipoTicketGameficacao,
  UsuarioResumoTrilha,
} from '@/src/@types/usuarioTypes/gameficacao';
import {
  obterGameficacaoPorFuncionario,
  obterUsuarioTrilha,
} from '@/src/services/usuarioService/gameficacaoService';

type ModoTrilha = 'geral' | 'backend' | 'frontend' | 'bancoDeDados';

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

// Removido 'banco de dados', 'database' e 'sql' para permitir o consumo dessa trilha
const TEMAS_REMOVIDOS = ['docker'];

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
  { id: 'bancoDeDados', label: 'Banco de Dados' },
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

  if (chave === 'bancoDeDados') {
    return (
      tiposTicket.find((t) => {
        const n = normalizarTexto(t.nomeTipoTicket);
        return (
          n === 'banco de dados' || n.includes('banco') || n.includes('dados')
        );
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

export function useTrilhaFuncionario() {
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
      const termoBusca =
        trilhaAtiva === 'bancoDeDados' ? 'banco de dados' : trilhaAtiva;

      return recomendacoes.filter((rec) =>
        normalizarTexto(rec.nomeTipoTicket).includes(termoBusca)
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

  // Destaca a trilha recomendada principal com base na área de menor nível do funcionário
  const trilhaRecomendadaDestaque = useMemo(() => {
    const areasValidas = tiposTicketExibidos.filter((t) =>
      ['backend', 'frontend', 'banco de dados'].includes(
        normalizarTexto(t.nomeTipoTicket)
      )
    );

    if (areasValidas.length === 0) return null;

    const areaPrioritaria = [...areasValidas].sort((a, b) => {
      if (a.nivelTipoTicket !== b.nivelTipoTicket) {
        return a.nivelTipoTicket - b.nivelTipoTicket;
      }
      return a.afinidadeMedia - b.afinidadeMedia;
    })[0];

    const recDaArea = recomendacoesExibidas.find(
      (rec) => rec.tipoTicketId === areaPrioritaria.tipoTicketId
    );

    return {
      area: areaPrioritaria.nomeTipoTicket,
      nivelAtual: areaPrioritaria.nivelTipoTicket,
      trilhas: recDaArea?.trilhas ?? [],
    };
  }, [tiposTicketExibidos, recomendacoesExibidas]);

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

  return {
    DIVISOES,
    TRILHAS_FIXAS,
    carregando,
    erro,
    gameficacao,
    nomeExibicao,
    trilhaAtiva,
    setTrilhaAtiva,
    trilhaAtualInfo,
    eloAtual,
    proximoElo,
    eloSelecionado,
    setEloSelecionadoId,
    recompensaSelecionada,
    progressoNoEloAtual,
    percentualBarra,
    indiceEloAtual,
    eloSelecionadoAlcancado,
    modalAberto,
    setModalAberto,
    tiposTicketExibidos,
    recomendacoesExibidas,
    trilhaRecomendadaDestaque,
  };
}