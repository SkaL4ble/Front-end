'use client';

import React, { useEffect, useState } from 'react';
import styles from './to-do.module.css';
import Ticket, { PrioridadeTicket, StatusTicket } from '@/src/components/ui/ticket/ticket';
import { ticketService } from '@/src/services/api/ticketService';
import { TicketResponse } from '@/src/services/api/ticket';

interface ItemTicket {
  id: string;
  titulo: string;
  descricao: string;
  status: StatusTicket;
  prioridade: PrioridadeTicket;
  categoria?: string;
  prazo?: string;
  responsavel: string;
  fotoResponsavel?: string;
}

// Converte o número de prioridade vindo da API para o texto usado no card
const MAPA_PRIORIDADE: Record<number, PrioridadeTicket> = {
  1: 'Baixa',
  2: 'Média',
  3: 'Alta',
};

// Converte o texto da prioridade na tela para o número esperado pela API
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

// Converte o statusTicketId do banco para o nome da coluna na tela
const MAPA_ID_PARA_STATUS: Record<number, StatusTicket> = {
  1: 'Concluídos',
  2: 'Em Andamento',
  3: 'Pendentes',
  4: 'Transferência',
};

// Converte o nome da coluna na tela para o statusTicketId esperado no PATCH da API
const MAPA_STATUS_PARA_ID: Record<StatusTicket, number> = {
  'Concluídos': 1,
  'Em Andamento': 2,
  'Pendentes': 3,
  'Transferência': 4,
};

// Aceita URL, data URI ou base64 puro; ajuste conforme o que o back realmente devolve
const resolverFoto = (imagem?: string | null) => {
  if (!imagem) return undefined;
  if (/^(https?:|data:|\/)/.test(imagem)) return imagem;
  return `data:image/png;base64,${imagem}`;
};

export default function ToDoPage() {
  const [filtro, setFiltro] = useState<'tickets' | 'todos'>('todos');
  const [ticketArrastadoId, setTicketArrastadoId] = useState<string | null>(null);
  const [colunaEmFoco, setColunaEmFoco] = useState<StatusTicket | null>(null);
  const [tickets, setTickets] = useState<ItemTicket[]>([]);

  // Guarda a resposta completa da API por ticket, necessária para montar o PUT sem sobrescrever campos
  const [ticketsApi, setTicketsApi] = useState<Record<string, TicketResponse>>({});

  const [projetoAtualId, setProjetoAtualId] = useState<string | null>(null);

  // IDs (usuarioId) dos membros do projeto atual. null = lista ainda não disponível, então não filtra por membro.
  // Quando houver o endpoint de membros, troque por: const [membrosProjeto, setMembrosProjeto] = ...
  const [membrosProjeto] = useState<Set<string> | null>(null);

  // Busca os tickets reais do banco ao abrir a tela
  useEffect(() => {
    const carregarTickets = async () => {
      try {
        const dados = await ticketService.listarTickets();

        const ticketsFormatados: ItemTicket[] = dados.map((item: TicketResponse) => ({
          id: String(item.ticketId),
          titulo: item.nomeTicket,
          descricao: '',
          status: MAPA_ID_PARA_STATUS[item.statusTicketId] ?? 'Pendentes',
          prioridade: MAPA_PRIORIDADE[item.prioridade] ?? 'Média',
          prazo: item.dataPrazo ?? undefined,
          responsavel: item.nomeUsuarioResponsavel,
          fotoResponsavel: resolverFoto(
            item.colaboradores?.find((c) => c.usuarioId === item.usuarioResponsavel)?.imagemUsuario
          ),
        }));

        setTickets(ticketsFormatados);
        setTicketsApi(
          Object.fromEntries(
            dados.map((item: TicketResponse) => [String(item.ticketId), item])
          )
        );

        // Provisório: usa o projeto do primeiro ticket até o "Trocar Projeto" estar ligado
        setProjetoAtualId((atual) => atual ?? dados[0]?.projetoId ?? null);
      } catch (erro) {
        console.error('Erro ao carregar tickets:', erro);
      }
    };

    carregarTickets();
  }, []);

  // Centraliza a atualização visual na tela e a chamada PATCH para salvar no banco
  const atualizarStatusTicket = async (id: string, novoStatus: StatusTicket) => {
    const ticketAtual = tickets.find((t) => t.id === id);

    // Mesmo status (ex.: soltar o card na própria coluna): evita PATCH desnecessário e o erro 400
    if (!ticketAtual || ticketAtual.status === novoStatus) return;

    const statusAnterior = ticketAtual.status;

    // Atualiza na tela imediatamente para resposta rápida
    setTickets((listaAtual) =>
      listaAtual.map((ticket) =>
        ticket.id === id ? { ...ticket, status: novoStatus } : ticket
      )
    );

    try {
      const statusTicketId = MAPA_STATUS_PARA_ID[novoStatus];
      await ticketService.mudarStatusTicket(Number(id), statusTicketId);
    } catch (erro) {
      console.error('Erro ao salvar status no banco:', erro);

      // Se a API falhar, volta o card para a coluna anterior para não dessincronizar
      setTickets((listaAtual) =>
        listaAtual.map((ticket) =>
          ticket.id === id ? { ...ticket, status: statusAnterior } : ticket
        )
      );
    }
  };

  // Funções de Drag and Drop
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

  // Alterna a prioridade na tela e persiste no banco (PUT /api/Ticket/{id}), com rollback em caso de erro
  const alternarPrioridade = async (idDoTicket: string) => {
    const ticketAtual = tickets.find((t) => t.id === idDoTicket);
    const original = ticketsApi[idDoTicket];
    if (!ticketAtual || !original) return;

    const prioridadeAnterior = ticketAtual.prioridade;
    const novaPrioridade = PROXIMA_PRIORIDADE[prioridadeAnterior];

    // Atualiza na tela imediatamente
    setTickets((listaAtual) =>
      listaAtual.map((t) =>
        t.id === idDoTicket ? { ...t, prioridade: novaPrioridade } : t
      )
    );

    try {
      await ticketService.atualizarTicket(Number(idDoTicket), {
        nomeTicket: original.nomeTicket,
        prioridade: MAPA_PRIORIDADE_PARA_ID[novaPrioridade],
        dataCriacao: original.dataCriacao,
        dataPrazo: original.dataPrazo,
        dataEntrega: original.dataEntrega,
        ativo: original.ativo,
        usuarioResponsavel: original.usuarioResponsavel,
        projetoId: original.projetoId,
        tipoTicketId: original.tipoTicketId,
        // Usa o status atual da tela (não o da carga inicial) para não desfazer movimentações
        statusTicketId: MAPA_STATUS_PARA_ID[ticketAtual.status],
      });
    } catch (erro) {
      console.error('Erro ao salvar prioridade no banco:', erro);

      // Se a API falhar, volta a prioridade anterior para não dessincronizar
      setTickets((listaAtual) =>
        listaAtual.map((t) =>
          t.id === idDoTicket ? { ...t, prioridade: prioridadeAnterior } : t
        )
      );
    }
  };

  // Move o ticket para a etapa anterior do fluxo e persiste no banco
  // (iniciar, concluir e transferir agora são feitos por drag and drop)
  const voltarTicket = (id: string) => {
    const ticketAtual = tickets.find((t) => t.id === id);
    if (!ticketAtual) return;

    if (ticketAtual.status === 'Concluídos') {
      atualizarStatusTicket(id, 'Em Andamento');
    } else if (ticketAtual.status === 'Em Andamento' || ticketAtual.status === 'Transferência') {
      atualizarStatusTicket(id, 'Pendentes');
    }
  };

  // Adiciona um novo ticket localmente (próximo passo: ligar ao POST /api/Ticket)
  const adicionarTicket = (statusDestino: StatusTicket) => {
    const tituloNovo = window.prompt(`Título do novo ticket em "${statusDestino}":`);
    if (!tituloNovo || !tituloNovo.trim()) return;

    const descricaoNova = window.prompt('Descrição breve (opcional):') || '';
    const prioridadeDigitada = window.prompt('Prioridade (Alta, Média ou Baixa):', 'Média');

    let prioridadeEscolhida: PrioridadeTicket = 'Média';
    if (prioridadeDigitada) {
      const textoLimpo = prioridadeDigitada.trim().toLowerCase();
      if (textoLimpo === 'alta') prioridadeEscolhida = 'Alta';
      if (textoLimpo === 'baixa') prioridadeEscolhida = 'Baixa';
    }

    const proximoNumero = String(tickets.length + 1).padStart(2, '0');

    const novoTicket: ItemTicket = {
      id: proximoNumero,
      titulo: tituloNovo.trim(),
      descricao: descricaoNova.trim(),
      status: statusDestino,
      prioridade: prioridadeEscolhida,
      responsavel: 'Dev Jr',
    };

    setTickets((listaAtual) => [...listaAtual, novoTicket]);
  };

  // Mostra só tickets do projeto atual e de responsáveis que participam dele
  const ticketVisivel = (ticket: ItemTicket) => {
    const dadosApi = ticketsApi[ticket.id];
    if (!dadosApi) return true; // ticket criado localmente, ainda sem dados da API

    if (projetoAtualId && dadosApi.projetoId !== projetoAtualId) return false;
    if (membrosProjeto && !membrosProjeto.has(dadosApi.usuarioResponsavel)) return false;

    return true;
  };

  const listarPorStatus = (statusColuna: StatusTicket) => {
    if (filtro === 'tickets' && statusColuna === 'Concluídos') {
      return [];
    }
    return tickets.filter((t) => t.status === statusColuna && ticketVisivel(t));
  };

  const nomeProjeto = projetoAtualId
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
        <h2>{nomeProjeto ?? 'Selecione um projeto'}</h2>

        <div className={styles.projectActions}>
          <div className={styles.campoSelect}>
            <select
              className={styles.select}
              value={filtro}
              onChange={(e) => setFiltro(e.target.value as 'tickets' | 'todos')}
            >
              <option value="todos">Todos</option>
              <option value="tickets">Tickets (Ativos)</option>
            </select>
            <img src="/icon/IDown.svg" alt="" className={`button-icon ${styles.selectIcon}`} />
          </div>

          <button type="button" className="big-button">
            <img src="/icon/ITrocarProjeto.svg" alt="" className="button-icon-big" />
            <span>Trocar Projeto</span>
          </button>
        </div>
      </div>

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
                  <Ticket
                    key={ticket.id}
                    {...ticket}
                    aoIniciarArrasto={() => iniciarArrasto(ticket.id)}
                    aoVoltar={
                      coluna.titulo !== 'Pendentes'
                        ? () => voltarTicket(ticket.id)
                        : undefined
                    }
                    aoMudarPrioridade={() => alternarPrioridade(ticket.id)}
                  />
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