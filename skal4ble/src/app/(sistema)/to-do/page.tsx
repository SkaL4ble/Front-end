'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import styles from './to-do.module.css';
import Ticket, { PrioridadeTicket, StatusTicket } from '@/src/components/ui/ticket/ticket';
import { ticketService } from '@/src/services/api/ticketService';
<<<<<<< Updated upstream
import { TicketResponse } from '@/src/services/api/ticket';
=======
import { projetoService } from '@/src/services/api/projetoService';
import { obterUsuarioIdLogado, usuarioEhTechLead } from '@/src/utils/auth';
import { TicketResponse } from '@/src/@types/ticket';
import { Projeto } from '@/src/@types/projeto';

type SituacaoPrazo =
  | 'sem-prazo'
  | 'atrasado'
  | 'vence-hoje'
  | 'em-breve'
  | 'no-prazo'
  | 'entregue-atrasado';
>>>>>>> Stashed changes

interface ItemTicket {
  id: string;
  titulo: string;
  descricao: string;
  status: StatusTicket;
  prioridade: PrioridadeTicket;
  categoria?: string;
  prazo?: string;
  situacaoPrazo: SituacaoPrazo;
  rotuloPrazo?: string;
  responsavel: string;
  fotoResponsavel?: string;
}

type FiltroVisual = 'todos' | 'tickets' | 'atrasados' | 'em-breve';

const MAPA_PRIORIDADE: Record<number, PrioridadeTicket> = {
  1: 'Baixa',
  2: 'Média',
  3: 'Alta',
};

const MAPA_PRIORIDADE_PARA_ID: Record<PrioridadeTicket, number> = {
  Baixa: 1,
  Média: 2,
  Alta: 3,
};

const PROXIMA_PRIORIDADE: Record<PrioridadeTicket, PrioridadeTicket> = {
  Baixa: 'Média',
  Média: 'Alta',
  Alta: 'Baixa',
};

const MAPA_ID_PARA_STATUS: Record<number, StatusTicket> = {
  1: 'Concluídos',
  2: 'Em Andamento',
  3: 'Pendentes',
  4: 'Transferência',
};

const MAPA_STATUS_PARA_ID: Record<StatusTicket, number> = {
  'Concluídos': 1,
  'Em Andamento': 2,
  'Pendentes': 3,
  'Transferência': 4,
};

const TIPO_TICKET_PADRAO_ID = 1;
const DIAS_EM_BREVE = 3;
const MS_POR_DIA = 1000 * 60 * 60 * 24;

const normalizarId = (valor?: string | null): string => (valor ?? '').trim().toLowerCase();

const resolverFoto = (imagem?: string | null) => {
  if (!imagem) return undefined;
  if (/^(https?:|data:|\/)/.test(imagem)) return imagem;
  return `data:image/png;base64,${imagem}`;
};

const obterIdProjeto = (projeto: Projeto): string => {
  const bruto = (projeto as any).projetoId ?? (projeto as any).id ?? '';
  return String(bruto);
};

const obterNomeProjeto = (projeto: Projeto): string => {
  return String((projeto as any).nomeProjeto ?? (projeto as any).nome ?? 'Projeto sem nome');
};

// O usuário participa do projeto se for o autor ou estiver em usuariosId
const usuarioPertenceAoProjeto = (projeto: Projeto, usuarioLogadoId?: string | null): boolean => {
  const idAlvo = normalizarId(usuarioLogadoId);
  if (!idAlvo) return true;

  if (normalizarId((projeto as any).autorId) === idAlvo) return true;

  const usuariosId = Array.isArray((projeto as any).usuariosId)
    ? (projeto as any).usuariosId
    : [];

  return usuariosId.some((id: unknown) => normalizarId(String(id)) === idAlvo);
};

// Extrai YYYY-MM-DD em horário local sem sofrer deslocamento de fuso horário
const paraChaveDiaLocal = (valor?: string | null): string | null => {
  if (!valor) return null;

  const matchDataSimples = /^(\d{4})-(\d{2})-(\d{2})$/.exec(valor.trim());
  if (matchDataSimples) {
    return `${matchDataSimples[1]}-${matchDataSimples[2]}-${matchDataSimples[3]}`;
  }

  const data = new Date(valor);
  if (Number.isNaN(data.getTime())) return null;

  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
};

// Usa UTC puro para diferença exata de dias inteiros (evita erro de 23h/25h em DST)
const chaveDiaParaTimestampUtc = (chaveDia: string): number => {
  const [ano, mes, dia] = chaveDia.split('-').map(Number);
  return Date.UTC(ano, mes - 1, dia);
};

const formatarDataCurta = (chaveDia: string): string => {
  const [ano, mes, dia] = chaveDia.split('-');
  return `${dia}/${mes}/${ano}`;
};

const paraInputDate = (iso?: string | null): string => {
  return paraChaveDiaLocal(iso) ?? '';
};

const paraIsoPrazo = (valorInput: string): string | null => {
  const limpo = valorInput.trim();
  if (!limpo) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(limpo)) return null;
  return new Date(`${limpo}T23:59:59.000Z`).toISOString();
};

const avaliarPrazoTicket = (
  dataPrazo?: string | null,
  dataEntrega?: string | null,
  concluido?: boolean
): { situacao: SituacaoPrazo; rotulo?: string } => {
  const chavePrazo = paraChaveDiaLocal(dataPrazo);
  if (!chavePrazo) {
    return { situacao: 'sem-prazo' };
  }

  const agora = new Date();
  const chaveHoje = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(
    agora.getDate()
  ).padStart(2, '0')}`;

  const tsPrazo = chaveDiaParaTimestampUtc(chavePrazo);
  const tsHoje = chaveDiaParaTimestampUtc(chaveHoje);
  const textoPrazo = formatarDataCurta(chavePrazo);

  if (concluido) {
    const chaveEntrega = paraChaveDiaLocal(dataEntrega) ?? chaveHoje;
    const tsEntrega = chaveDiaParaTimestampUtc(chaveEntrega);

    if (tsEntrega > tsPrazo) {
      return {
        situacao: 'entregue-atrasado',
        rotulo: `Entregue fora do prazo (${textoPrazo})`,
      };
    }

    return {
      situacao: 'no-prazo',
      rotulo: `No prazo (${textoPrazo})`,
    };
  }

  if (tsPrazo < tsHoje) {
    const diasAtraso = Math.round((tsHoje - tsPrazo) / MS_POR_DIA);
    return {
      situacao: 'atrasado',
      rotulo: `Atrasado ${diasAtraso}d (${textoPrazo})`,
    };
  }

  if (tsPrazo === tsHoje) {
    return {
      situacao: 'vence-hoje',
      rotulo: `Vence hoje (${textoPrazo})`,
    };
  }

  const diffDias = Math.round((tsPrazo - tsHoje) / MS_POR_DIA);
  if (diffDias <= DIAS_EM_BREVE) {
    return {
      situacao: 'em-breve',
      rotulo: `Vence em ${diffDias}d (${textoPrazo})`,
    };
  }

  return {
    situacao: 'no-prazo',
    rotulo: `Prazo: ${textoPrazo}`,
  };
};

const classePrazo = (situacao: SituacaoPrazo): string => {
  switch (situacao) {
    case 'atrasado':
    case 'entregue-atrasado':
      return styles.prazoAtrasado;
    case 'vence-hoje':
      return styles.prazoHoje;
    case 'em-breve':
      return styles.prazoEmBreve;
    case 'no-prazo':
      return styles.prazoNoPrazo;
    default:
      return '';
  }
};

export default function ToDoPage() {
  const [filtro, setFiltro] = useState<FiltroVisual>('todos');
  const [ticketArrastadoId, setTicketArrastadoId] = useState<string | null>(null);
  const [colunaEmFoco, setColunaEmFoco] = useState<StatusTicket | null>(null);
  const [tickets, setTickets] = useState<ItemTicket[]>([]);
  const [ticketsApi, setTicketsApi] = useState<Record<string, TicketResponse>>({});

  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [projetoAtualId, setProjetoAtualId] = useState<string | null>(null);
  const [menuProjetosAberto, setMenuProjetosAberto] = useState(false);
  const seletorProjetoRef = useRef<HTMLDivElement | null>(null);

  // Avisos visíveis na tela (a tela não apaga os tickets em silêncio)
  const [avisoTela, setAvisoTela] = useState<string | null>(null);
  const [erroTickets, setErroTickets] = useState<string | null>(null);

  // Estados da edição inline na própria tela
  const [ticketEditandoId, setTicketEditandoId] = useState<string | null>(null);
  const [nomeEditando, setNomeEditando] = useState('');
  const [prioridadeEditando, setPrioridadeEditando] = useState<PrioridadeTicket>('Média');
  const [statusEditando, setStatusEditando] = useState<StatusTicket>('Pendentes');
  const [projetoEditandoId, setProjetoEditandoId] = useState('');
  const [prazoEditando, setPrazoEditando] = useState('');
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);
  const [confirmandoDeleteId, setConfirmandoDeleteId] = useState<string | null>(null);

  const projetoAtual = projetos.find((p) => obterIdProjeto(p) === projetoAtualId);

  // Membros do projeto aberto: usuariosId + autor
  const membrosProjeto = useMemo(() => {
    if (!projetoAtual) return null;

    const ids: unknown[] = Array.isArray((projetoAtual as any).usuariosId)
      ? (projetoAtual as any).usuariosId
      : [];

    const conjunto = new Set<string>(ids.map((id) => normalizarId(String(id))));

    const autor = normalizarId((projetoAtual as any).autorId);
    if (autor) conjunto.add(autor);

    return conjunto;
  }, [projetoAtual]);

  // Converte a resposta bruta da API para o formato visual usado nas colunas
  const mapearTicketsParaTela = useCallback((dados: TicketResponse[]): ItemTicket[] => {
    return dados.map((item: TicketResponse) => {
      const status = MAPA_ID_PARA_STATUS[item.statusTicketId] ?? 'Pendentes';
      const infoPrazo = avaliarPrazoTicket(
        item.dataPrazo,
        item.dataEntrega,
        status === 'Concluídos'
      );

      return {
        id: String(item.ticketId),
        titulo: item.nomeTicket,
        descricao: '',
        status,
        prioridade: MAPA_PRIORIDADE[item.prioridade] ?? 'Média',
        prazo: item.dataPrazo ?? undefined,
        situacaoPrazo: infoPrazo.situacao,
        rotuloPrazo: infoPrazo.rotulo,
        responsavel: item.nomeUsuarioResponsavel ?? 'Sem responsável',
        fotoResponsavel: resolverFoto(
          item.colaboradores?.find((c) => c.usuarioId === item.usuarioResponsavel)?.imagemUsuario
        ),
      };
    });
  }, []);

  // Busca tickets na API (filtrando por projetoId quando houver projeto ativo)
  const carregarTickets = useCallback(
    async (projetoId?: string | null) => {
      setErroTickets(null);

      try {
        const dados = await ticketService.listarTickets(
          projetoId ? { projetoId } : {}
        );

        setTickets(mapearTicketsParaTela(dados));
        setTicketsApi(
          Object.fromEntries(
            dados.map((item: TicketResponse) => [String(item.ticketId), item])
          )
        );
      } catch (erro: any) {
        console.error('Erro ao carregar tickets:', erro);
        setErroTickets(
          `Não foi possível carregar os tickets (${erro?.message ?? 'erro desconhecido'}).`
        );
      }
    },
    [mapearTicketsParaTela]
  );

  // Carrega os projetos do usuário e abre o primeiro. Se algo falhar, os tickets não somem.
  useEffect(() => {
    let ativo = true;

    const inicializarTela = async () => {
      setAvisoTela(null);
      const usuarioLogadoId = obterUsuarioIdLogado();
      const ehTechLead = usuarioEhTechLead();

      let listaProjetos: Projeto[] = [];
      let falhouProjetos = false;

      try {
        listaProjetos = await projetoService.ListarProjetos();
      } catch (erro: any) {
        falhouProjetos = true;
        console.error('Erro ao carregar projetos:', erro);
        if (ativo) {
          setAvisoTela(
            `Não foi possível carregar os projetos (${erro?.message ?? 'erro desconhecido'}). Exibindo os tickets sem filtro de projeto.`
          );
        }
      }

      if (!ativo) return;

      // Tech Lead vê todos os projetos; os demais, só os que participam
      const projetosPermitidos = ehTechLead
        ? listaProjetos
        : listaProjetos.filter((proj) => usuarioPertenceAoProjeto(proj, usuarioLogadoId));

      console.log(
        '[to-do] projetos da API:', listaProjetos.length,
        '| permitidos:', projetosPermitidos.length,
        '| techLead:', ehTechLead
      );

      setProjetos(projetosPermitidos);

      // Falha ao listar projetos: mostra todos os tickets em vez de uma tela vazia
      if (falhouProjetos) {
        setProjetoAtualId(null);
        await carregarTickets(null);
        return;
      }

      // Há projetos permitidos: abre o primeiro
      if (projetosPermitidos.length > 0) {
        const primeiroId = obterIdProjeto(projetosPermitidos[0]);
        setProjetoAtualId(primeiroId);
        await carregarTickets(primeiroId);
        return;
      }

      // A API respondeu, mas nenhum projeto inclui o usuário logado
      setProjetoAtualId(null);
      setTickets([]);
      setTicketsApi({});
      setAvisoTela(
        listaProjetos.length > 0
          ? `A API retornou ${listaProjetos.length} projeto(s), mas nenhum inclui o seu usuário.`
          : 'A API não retornou nenhum projeto.'
      );
    };

    inicializarTela();

    return () => {
      ativo = false;
    };
  }, [carregarTickets]);

  // Fecha o menu de projetos ao clicar fora do seletor
  useEffect(() => {
    if (!menuProjetosAberto) return;

    const aoClicarFora = (evento: MouseEvent) => {
      if (
        seletorProjetoRef.current &&
        !seletorProjetoRef.current.contains(evento.target as Node)
      ) {
        setMenuProjetosAberto(false);
      }
    };

    document.addEventListener('mousedown', aoClicarFora);
    return () => document.removeEventListener('mousedown', aoClicarFora);
  }, [menuProjetosAberto]);

  // Troca o projeto ativo apenas se estiver na lista permitida ao usuário
  const selecionarProjeto = async (novoProjetoId: string) => {
    const permitido = projetos.some((p) => obterIdProjeto(p) === novoProjetoId);
    if (!permitido) return;

    setProjetoAtualId(novoProjetoId);
    setMenuProjetosAberto(false);
    setConfirmandoDeleteId(null);
    setTicketEditandoId(null);
    await carregarTickets(novoProjetoId);
  };

  // Atualiza status de forma otimista no drag-and-drop ou botão voltar, com rollback se falhar
  const atualizarStatusTicket = async (id: string, novoStatus: StatusTicket) => {
    const ticketAtual = tickets.find((t) => t.id === id);
    if (!ticketAtual || ticketAtual.status === novoStatus) return;

    const statusAnterior = ticketAtual.status;
    const agoraIso = new Date().toISOString();

    setTickets((listaAtual) =>
      listaAtual.map((ticket) => {
        if (ticket.id !== id) return ticket;
        const prazoAtualizado = avaliarPrazoTicket(
          ticket.prazo,
          novoStatus === 'Concluídos' ? agoraIso : null,
          novoStatus === 'Concluídos'
        );
        return {
          ...ticket,
          status: novoStatus,
          situacaoPrazo: prazoAtualizado.situacao,
          rotuloPrazo: prazoAtualizado.rotulo,
        };
      })
    );

    try {
      const statusTicketId = MAPA_STATUS_PARA_ID[novoStatus];
      await ticketService.mudarStatusTicket(Number(id), statusTicketId);
      await carregarTickets(projetoAtualId);
    } catch (erro) {
      console.error('Erro ao salvar status no banco:', erro);

      setTickets((listaAtual) =>
        listaAtual.map((ticket) => {
          if (ticket.id !== id) return ticket;
          const prazoRevertido = avaliarPrazoTicket(
            ticket.prazo,
            ticketsApi[id]?.dataEntrega,
            statusAnterior === 'Concluídos'
          );
          return {
            ...ticket,
            status: statusAnterior,
            situacaoPrazo: prazoRevertido.situacao,
            rotuloPrazo: prazoRevertido.rotulo,
          };
        })
      );
    }
  };

  const iniciarArrasto = (id: string) => {
    setTicketArrastadoId(id);
  };

  const permitirSoltar = (e: React.DragEvent<HTMLDivElement>, statusColuna: StatusTicket) => {
    e.preventDefault();
    if (colunaEmFoco !== statusColuna) {
      setColunaEmFoco(statusColuna);
    }
  };

  const soltarNaColuna = (statusDestino: StatusTicket) => {
    if (!ticketArrastadoId) return;

    atualizarStatusTicket(ticketArrastadoId, statusDestino);

    setTicketArrastadoId(null);
    setColunaEmFoco(null);
  };

  // Alterna prioridade ciclando 1 -> 2 -> 3 e persiste via PUT
  const alternarPrioridade = async (idDoTicket: string) => {
    const ticketAtual = tickets.find((t) => t.id === idDoTicket);
    const original = ticketsApi[idDoTicket];
    if (!ticketAtual || !original) return;

    const prioridadeAnterior = ticketAtual.prioridade;
    const novaPrioridade = PROXIMA_PRIORIDADE[prioridadeAnterior];

    setTickets((listaAtual) =>
      listaAtual.map((t) =>
        t.id === idDoTicket ? { ...t, prioridade: novaPrioridade } : t
      )
    );

    try {
      await ticketService.atualizarTicket(Number(idDoTicket), {
        nomeTicket: original.nomeTicket,
        prioridade: MAPA_PRIORIDADE_PARA_ID[novaPrioridade],
        dataPrazo: original.dataPrazo,
        dataEntrega: original.dataEntrega,
        usuarioResponsavel: original.usuarioResponsavel,
        projetoId: original.projetoId,
        tipoTicketId: original.tipoTicketId,
        statusTicketId: MAPA_STATUS_PARA_ID[ticketAtual.status],
      });
    } catch (erro) {
      console.error('Erro ao salvar prioridade no banco:', erro);

      setTickets((listaAtual) =>
        listaAtual.map((t) =>
          t.id === idDoTicket ? { ...t, prioridade: prioridadeAnterior } : t
        )
      );
    }
  };

  // Preenche o formulário inline com os dados atuais do ticket selecionado
  const iniciarEdicaoTicket = (id: string) => {
    const ticketAtual = tickets.find((t) => t.id === id);
    const original = ticketsApi[id];
    if (!ticketAtual || !original) return;

    setTicketEditandoId(id);
    setNomeEditando(original.nomeTicket);
    setPrioridadeEditando(ticketAtual.prioridade);
    setStatusEditando(ticketAtual.status);
    setProjetoEditandoId(original.projetoId);
    setPrazoEditando(paraInputDate(original.dataPrazo));
    setConfirmandoDeleteId(null);
  };

  const cancelarEdicaoTicket = () => {
    setTicketEditandoId(null);
    setSalvandoEdicao(false);
    setConfirmandoDeleteId(null);
  };

  // Salva alterações completas (nome, status, prioridade, prazo e projeto) via PUT
  const salvarEdicaoTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketEditandoId) return;

    const original = ticketsApi[ticketEditandoId];
    if (!original) return;

    if (!nomeEditando.trim()) {
      window.alert('Informe o título do ticket.');
      return;
    }

    setSalvandoEdicao(true);
    try {
      const projetoDestino = projetoEditandoId || original.projetoId;
      const novaDataPrazo = paraIsoPrazo(prazoEditando);
      const estaConcluidoDestino = statusEditando === 'Concluídos';

      await ticketService.atualizarTicket(Number(ticketEditandoId), {
        nomeTicket: nomeEditando.trim(),
        prioridade: MAPA_PRIORIDADE_PARA_ID[prioridadeEditando],
        dataPrazo: novaDataPrazo,
        dataEntrega: estaConcluidoDestino ? (original.dataEntrega ?? new Date().toISOString()) : null,
        usuarioResponsavel: original.usuarioResponsavel,
        projetoId: projetoDestino,
        tipoTicketId: original.tipoTicketId,
        statusTicketId: MAPA_STATUS_PARA_ID[statusEditando],
      });

      setTicketEditandoId(null);
      setConfirmandoDeleteId(null);
      await carregarTickets(projetoAtualId);
    } catch (erro: any) {
      console.error('Erro ao atualizar ticket:', erro);
      window.alert(erro?.message ?? 'Erro ao atualizar ticket.');
    } finally {
      setSalvandoEdicao(false);
    }
  };

  // Exige 2 cliques para evitar exclusão acidental e chama DELETE /api/Ticket/{id}
  const excluirTicket = async (id: string) => {
    if (confirmandoDeleteId !== id) {
      setConfirmandoDeleteId(id);
      return;
    }

    try {
      await ticketService.deletarTicket(Number(id));
      if (ticketEditandoId === id) {
        setTicketEditandoId(null);
      }
      setConfirmandoDeleteId(null);
      await carregarTickets(projetoAtualId);
    } catch (erro: any) {
      console.error('Erro ao excluir ticket:', erro);
      window.alert(erro?.message ?? 'Erro ao excluir ticket.');
    }
  };

  const voltarTicket = (id: string) => {
    const ticketAtual = tickets.find((t) => t.id === id);
    if (!ticketAtual) return;

    if (ticketAtual.status === 'Concluídos') {
      atualizarStatusTicket(id, 'Em Andamento');
    } else if (ticketAtual.status === 'Em Andamento' || ticketAtual.status === 'Transferência') {
      atualizarStatusTicket(id, 'Pendentes');
    }
  };

  // Cria novo ticket já vinculado ao projetoAtualId via POST /api/Ticket
  const adicionarTicket = async (statusDestino: StatusTicket) => {
    if (!projetoAtualId) {
      window.alert('Selecione um projeto antes de adicionar um ticket.');
      return;
    }

    const tituloNovo = window.prompt(`Título do novo ticket em "${statusDestino}":`);
    if (!tituloNovo || !tituloNovo.trim()) return;

    const prioridadeDigitada = window.prompt('Prioridade (Alta, Média ou Baixa):', 'Média');

    let prioridadeEscolhida: PrioridadeTicket = 'Média';
    if (prioridadeDigitada) {
      const textoLimpo = prioridadeDigitada.trim().toLowerCase();
      if (textoLimpo === 'alta') prioridadeEscolhida = 'Alta';
      if (textoLimpo === 'baixa') prioridadeEscolhida = 'Baixa';
    }

    const prazoDigitado = window.prompt('Prazo (AAAA-MM-DD, opcional):', '');
    const dataPrazoIso = prazoDigitado ? paraIsoPrazo(prazoDigitado) : null;

    if (prazoDigitado && prazoDigitado.trim() && !dataPrazoIso) {
      window.alert('Data de prazo inválida. Use o formato AAAA-MM-DD.');
      return;
    }

    try {
      await ticketService.criarTicket({
        nomeTicket: tituloNovo.trim(),
        prioridade: MAPA_PRIORIDADE_PARA_ID[prioridadeEscolhida],
        dataPrazo: dataPrazoIso,
        usuarioResponsavel: null,
        projetoId: projetoAtualId,
        tipoTicketId: TIPO_TICKET_PADRAO_ID,
        statusTicketId: MAPA_STATUS_PARA_ID[statusDestino],
      });

      await carregarTickets(projetoAtualId);
    } catch (erro: any) {
      console.error('Erro ao criar ticket:', erro);
      window.alert(erro?.message ?? 'Erro ao criar ticket.');
    }
  };

  // Filtros locais: projeto aberto, participação do responsável no projeto e situação de prazo
  const ticketVisivel = (ticket: ItemTicket) => {
    const dadosApi = ticketsApi[ticket.id];
    if (!dadosApi) return true;

    if (projetoAtualId && normalizarId(dadosApi.projetoId) !== normalizarId(projetoAtualId)) {
      return false;
    }

    // Esconde tickets cujo responsável não participa do projeto
    if (membrosProjeto && dadosApi.usuarioResponsavel) {
      if (!membrosProjeto.has(normalizarId(dadosApi.usuarioResponsavel))) return false;
    }

    if (filtro === 'atrasados') {
      return ticket.situacaoPrazo === 'atrasado';
    }

    if (filtro === 'em-breve') {
      return ticket.situacaoPrazo === 'vence-hoje' || ticket.situacaoPrazo === 'em-breve';
    }

    return true;
  };

  const listarPorStatus = (statusColuna: StatusTicket) => {
    if (filtro === 'tickets' && statusColuna === 'Concluídos') {
      return [];
    }
    return tickets.filter((t) => t.status === statusColuna && ticketVisivel(t));
  };

  const nomeProjeto = projetoAtual
    ? obterNomeProjeto(projetoAtual)
    : projetoAtualId
      ? Object.values(ticketsApi).find((t) => t.projetoId === projetoAtualId)?.nomeProjeto
      : undefined;

  const colunas: { titulo: StatusTicket; textoBotao: string; iconeBotao: string }[] = [
    { titulo: 'Pendentes', textoBotao: 'Adicionar Ticket', iconeBotao: '/icon/IAdd.svg' },
    { titulo: 'Em Andamento', textoBotao: 'Adicionar Ticket', iconeBotao: '/icon/IAdd.svg' },
    { titulo: 'Concluídos', textoBotao: 'Adicionar Ticket', iconeBotao: '/icon/IAdd.svg' },
    { titulo: 'Transferência', textoBotao: 'Pedir Transferência', iconeBotao: '/icon/ITransfer.svg' },
  ];

  return (
    <>
      <header className="header-projetos">
        <h1>To-Do List</h1>
      </header>

      <div className={styles.projectBar}>
        <h2>{nomeProjeto ?? 'Nenhum projeto atribuído'}</h2>

        <div className={styles.projectActions}>
          <div className={styles.campoSelect}>
            <select
              className={styles.select}
              value={filtro}
              onChange={(e) => setFiltro(e.target.value as FiltroVisual)}
            >
              <option value="todos">Todos</option>
              <option value="tickets">Tickets (Ativos)</option>
              <option value="atrasados">Atrasados</option>
              <option value="em-breve">Vencem em breve</option>
            </select>
            <img src="/icon/IDown.svg" alt="" className={`button-icon ${styles.selectIcon}`} />
          </div>

          <div ref={seletorProjetoRef} style={{ position: 'relative' }}>
            <button
              type="button"
              className="big-button"
              onClick={() => setMenuProjetosAberto((aberto) => !aberto)}
            >
              <img src="/icon/ITrocarProjeto.svg" alt="" className="button-icon-big" />
              <span>Trocar Projeto</span>
            </button>

            {menuProjetosAberto && (
              <div className={styles.dropdownProjetos}>
                {projetos.length === 0 ? (
                  <span className={styles.projetoVazio}>Nenhum projeto atribuído</span>
                ) : (
                  projetos.map((proj) => {
                    const idProj = obterIdProjeto(proj);
                    const selecionado = idProj === projetoAtualId;

                    return (
                      <button
                        key={idProj}
                        type="button"
                        onClick={() => selecionarProjeto(idProj)}
                        className={`${styles.projetoOpcao} ${selecionado ? styles.projetoOpcaoAtiva : ''}`}
                      >
                        {obterNomeProjeto(proj)}
                      </button>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {avisoTela && <p role="alert" className={styles.avisoTela}>{avisoTela}</p>}
      {erroTickets && <p role="alert" className={styles.avisoTela}>{erroTickets}</p>}

      {ticketEditandoId && (
        <form onSubmit={salvarEdicaoTicket} className={styles.painelEdicao}>
          <div className={styles.camposEdicao}>
            <input
              type="text"
              className={styles.inputEdicao}
              value={nomeEditando}
              onChange={(e) => setNomeEditando(e.target.value)}
              placeholder="Título do ticket"
            />

            <select
              className={styles.selectEdicao}
              value={statusEditando}
              onChange={(e) => setStatusEditando(e.target.value as StatusTicket)}
            >
              <option value="Pendentes">Pendentes</option>
              <option value="Em Andamento">Em Andamento</option>
              <option value="Concluídos">Concluídos</option>
              <option value="Transferência">Transferência</option>
            </select>

            <select
              className={styles.selectEdicao}
              value={prioridadeEditando}
              onChange={(e) => setPrioridadeEditando(e.target.value as PrioridadeTicket)}
            >
              <option value="Baixa">Baixa</option>
              <option value="Média">Média</option>
              <option value="Alta">Alta</option>
            </select>

            <input
              type="date"
              className={styles.selectEdicao}
              value={prazoEditando}
              onChange={(e) => setPrazoEditando(e.target.value)}
              aria-label="Prazo do ticket"
            />

            <select
              className={styles.selectEdicao}
              value={projetoEditandoId}
              onChange={(e) => setProjetoEditandoId(e.target.value)}
            >
              {projetos.map((proj) => {
                const idProj = obterIdProjeto(proj);
                return (
                  <option key={idProj} value={idProj}>
                    {obterNomeProjeto(proj)}
                  </option>
                );
              })}
            </select>
          </div>

          <div className={styles.acoesEdicao}>
            <button
              type="button"
              onClick={() => excluirTicket(ticketEditandoId)}
              className={`${styles.btnDelete} ${
                confirmandoDeleteId === ticketEditandoId ? styles.btnDeleteConfirmar : ''
              }`}
            >
              {confirmandoDeleteId === ticketEditandoId ? 'Confirmar excluir' : 'Excluir'}
            </button>

            <button
              type="button"
              className="button-todo"
              onClick={cancelarEdicaoTicket}
              disabled={salvandoEdicao}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="big-button"
              disabled={salvandoEdicao}
            >
              <span>{salvandoEdicao ? 'Salvando...' : 'Salvar'}</span>
            </button>
          </div>
        </form>
      )}

      <section className={styles.board}>
        {colunas.map((coluna) => {
          const estaDestacada = colunaEmFoco === coluna.titulo;
          const ticketsDaColuna = listarPorStatus(coluna.titulo);

          return (
            <div
              key={coluna.titulo}
              className={`container-25op ${styles.columnCard} ${estaDestacada ? styles.columnDragOver : ''}`}
              onDragOver={(e) => permitirSoltar(e, coluna.titulo)}
              onDragLeave={() => setColunaEmFoco(null)}
              onDrop={() => soltarNaColuna(coluna.titulo)}
            >
              <h3>{coluna.titulo} ({ticketsDaColuna.length})</h3>
              <div className={styles.cardsList}>
                {ticketsDaColuna.map((ticket) => (
                  <div key={ticket.id} className={styles.cardWrapper}>
                    {ticket.rotuloPrazo && (
                      <div className={`${styles.cardPrazoBar} ${classePrazo(ticket.situacaoPrazo)}`}>
                        <span>{ticket.rotuloPrazo}</span>
                      </div>
                    )}
                    <Ticket
                      {...ticket}
                      aoIniciarArrasto={() => iniciarArrasto(ticket.id)}
                      aoVoltar={
                        coluna.titulo !== 'Pendentes'
                          ? () => voltarTicket(ticket.id)
                          : undefined
                      }
                      aoMudarPrioridade={() => alternarPrioridade(ticket.id)}
                    />
                    <div className={styles.cardAcoes}>
                      <button
                        type="button"
                        className={styles.btnMiniAcao}
                        onClick={() => iniciarEdicaoTicket(ticket.id)}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        className={`${styles.btnMiniAcao} ${styles.btnMiniDelete} ${
                          confirmandoDeleteId === ticket.id ? styles.btnDeleteConfirmar : ''
                        }`}
                        onClick={() => excluirTicket(ticket.id)}
                      >
                        {confirmandoDeleteId === ticket.id ? 'Confirmar?' : 'Excluir'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className={`button-todo ${styles.addButton}`}
                onClick={() => adicionarTicket(coluna.titulo)}
              >
                <img src={coluna.iconeBotao} alt="" className="button-icon" />
                <span>{coluna.textoBotao}</span>
              </button>
            </div>
          );
        })}
      </section>
    </>
  );
}