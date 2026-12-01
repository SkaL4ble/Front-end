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

const MAPA_PRIORIDADE: Record<number, PrioridadeTicket> = {
  1: 'Baixa',
  2: 'Média',
  3: 'Alta',
};

const STATUS_VALIDOS: StatusTicket[] = [
  'Pendentes',
  'Em Andamento',
  'Concluídos',
  'Transferência',
];

export default function ToDoPage() {
  const [filtro, setFiltro] = useState<'tickets' | 'todos'>('todos');
  const [ticketArrastadoId, setTicketArrastadoId] = useState<string | null>(null);
  const [colunaEmFoco, setColunaEmFoco] = useState<StatusTicket | null>(null);
  const [tickets, setTickets] = useState<ItemTicket[]>([]);

  useEffect(() => {
    const carregarTickets = async () => {
      try {
        const dados = await ticketService.listarTickets();

        const ticketsFormatados: ItemTicket[] = dados.map((item: TicketResponse) => ({
          id: String(item.ticketId),
          titulo: item.nomeTicket,
          descricao: '',
          status: STATUS_VALIDOS.includes(item.nomeStatusTicket as StatusTicket)
            ? (item.nomeStatusTicket as StatusTicket)
            : 'Pendentes',
          prioridade: MAPA_PRIORIDADE[item.prioridade] ?? 'Média',
          prazo: item.dataPrazo ?? undefined,
          responsavel: item.nomeUsuarioResponsavel,
        }));

        setTickets(ticketsFormatados);
      } catch (erro) {
        console.error('Erro ao carregar tickets:', erro);
      }
    };

    carregarTickets();
  }, []);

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

    setTickets((listaAtual) =>
      listaAtual.map((ticket) =>
        ticket.id === ticketArrastadoId ? { ...ticket, status: statusDestino } : ticket
      )
    );

    setTicketArrastadoId(null);
    setColunaEmFoco(null);
  };

  // Alterna a prioridade ao clicar na etiqueta do card (Baixa -> Média -> Alta)
  const alternarPrioridade = (idDoTicket: string) => {
    setTickets((listaAtual) =>
      listaAtual.map((ticket) => {
        if (ticket.id !== idDoTicket) return ticket;

        let novaPrioridade: PrioridadeTicket = 'Média';
        if (ticket.prioridade === 'Baixa') novaPrioridade = 'Média';
        if (ticket.prioridade === 'Média') novaPrioridade = 'Alta';
        if (ticket.prioridade === 'Alta') novaPrioridade = 'Baixa';

        return { ...ticket, prioridade: novaPrioridade };
      })
    );
  };

  // Move o ticket para a próxima etapa do fluxo
  const avancarTicket = (id: string) => {
    setTickets((listaAtual) =>
      listaAtual.map((ticket) => {
        if (ticket.id !== id) return ticket;
        if (ticket.status === 'Pendentes') return { ...ticket, status: 'Em Andamento' };
        if (ticket.status === 'Transferência') return { ...ticket, status: 'Em Andamento' };
        if (ticket.status === 'Em Andamento') return { ...ticket, status: 'Concluídos' };
        return ticket;
      })
    );
  };

  const voltarTicket = (id: string) => {
    setTickets((listaAtual) =>
      listaAtual.map((ticket) => {
        if (ticket.id !== id) return ticket;
        if (ticket.status === 'Concluídos') return { ...ticket, status: 'Em Andamento' };
        if (ticket.status === 'Em Andamento') return { ...ticket, status: 'Pendentes' };
        if (ticket.status === 'Transferência') return { ...ticket, status: 'Pendentes' };
        return ticket;
      })
    );
  };

  // Envia o ticket para a coluna de Transferência
  const transferirTicket = (id: string) => {
    setTickets((listaAtual) =>
      listaAtual.map((ticket) =>
        ticket.id === id ? { ...ticket, status: 'Transferência' } : ticket
      )
    );
  };

  // Adiciona um novo ticket já permitindo escolher a prioridade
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

  const listarPorStatus = (statusColuna: StatusTicket) => {
    if (filtro === 'tickets' && statusColuna === 'Concluídos') {
      return [];
    }
    return tickets.filter((t) => t.status === statusColuna);
  };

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
        <h2>*Nome do Projeto*</h2>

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

          return (
            <div
              key={coluna.titulo}
              className={`container-25op ${styles.columnCard} ${estaDestacada ? styles.columnDragOver : ''}`}
              onDragOver={(e) => permitirSoltar(e, coluna.titulo)}
              onDragLeave={() => setColunaEmFoco(null)}
              onDrop={() => soltarNaColuna(coluna.titulo)}
            >
              <h3>{coluna.titulo}</h3>
              <div className={styles.cardsList}>
                {listarPorStatus(coluna.titulo).map((ticket) => (
                  <Ticket
                    key={ticket.id}
                    {...ticket}
                    aoIniciarArrasto={() => iniciarArrasto(ticket.id)}
                    aoVoltar={
                      coluna.titulo !== 'Pendentes'
                        ? () => voltarTicket(ticket.id)
                        : undefined
                    }
                    aoAvancar={
                      coluna.titulo !== 'Concluídos'
                        ? () => avancarTicket(ticket.id)
                        : undefined
                    }
                    aoTransferir={
                      coluna.titulo !== 'Concluídos' && coluna.titulo !== 'Transferência'
                        ? () => transferirTicket(ticket.id)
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