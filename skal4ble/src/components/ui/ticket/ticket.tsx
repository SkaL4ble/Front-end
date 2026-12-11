'use client';

import React from 'react';
import { ArrowRightLeft, Calendar, Check, Flag, Pencil, Tag, Trash2, User, X } from 'lucide-react';
import estilos from './ticket.module.css';
import { InitialsAvatar } from '@/src/components/ui/avatar/InitialsAvatar';

export type StatusTicket = 'Pendentes' | 'Em Andamento' | 'Concluídos' | 'Transferência';
export type PrioridadeTicket = 'Alta' | 'Média' | 'Baixa';

export interface TicketProps {
  id: string;
  titulo: string;
  descricao?: string;
  status: StatusTicket;
  prioridade?: PrioridadeTicket;
  categoria?: string;
  prazo?: string;
  responsavel?: string;
  transferenciaParaNome?: string;
  transferenciaMotivo?: string;
  aoIniciarArrasto?: (e: React.DragEvent<HTMLElement>) => void;
  aoEditar?: () => void;
  aoExcluir?: () => void;
  confirmandoExclusao?: boolean;
  aoMudarPrioridade?: () => void;
  podeDecidirTransferencia?: boolean;
  aoAprovarTransferencia?: () => void;
  aoRecusarTransferencia?: () => void;
}

/* ================== */
/*   Helpers: prazo   */
/* ================== */

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

type TomPrazo = 'atrasado' | 'urgente' | 'proximo' | 'normal' | 'concluido';

const CLASSE_TOM_PRAZO: Record<TomPrazo, string> = {
  atrasado: estilos.prazoAtrasado,
  urgente: estilos.prazoUrgente,
  proximo: estilos.prazoProximo,
  normal: estilos.prazoNormal,
  concluido: estilos.prazoConcluido,
};

// Lê só AAAA-MM-DD para evitar o deslocamento de fuso (UTC x horário local)
const lerDataLocal = (valor: string) => {
  const [ano, mes, dia] = valor.slice(0, 10).split('-').map(Number);
  if (!ano || !mes || !dia) return null;
  return new Date(ano, mes - 1, dia);
};

// "15 dez" (com o ano só se for diferente do atual)
const formatarDataCurta = (data: Date) => {
  const base = `${data.getDate()} ${MESES[data.getMonth()]}`;
  return data.getFullYear() === new Date().getFullYear() ? base : `${base} ${data.getFullYear()}`;
};

interface InfoPrazo {
  texto: string;
  data: string;
  mostrarData: boolean;
  completo: string;
  tom: TomPrazo;
}

const descreverPrazo = (prazo: string, concluido: boolean): InfoPrazo | null => {
  const data = lerDataLocal(prazo);
  if (!data) return null;

  const agora = new Date();
  const inicioHoje = new Date(agora.getFullYear(), agora.getMonth(), agora.getDate());
  const dias = Math.round((data.getTime() - inicioHoje.getTime()) / 86_400_000);

  const dataCurta = formatarDataCurta(data);
  const completo = data.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const base = { data: dataCurta, completo };

  if (concluido) {
    return { ...base, texto: `Entregue em: ${dataCurta}`, mostrarData: false, tom: 'concluido' };
  }
  if (dias < 0) {
    const atraso = Math.abs(dias);
    return {
      ...base,
      texto: `Atrasado há ${atraso} dia${atraso > 1 ? 's' : ''}`,
      mostrarData: true,
      tom: 'atrasado',
    };
  }
  if (dias === 0) return { ...base, texto: 'Vence hoje', mostrarData: false, tom: 'urgente' };
  if (dias === 1) return { ...base, texto: 'Vence amanhã', mostrarData: false, tom: 'urgente' };
  if (dias <= 3) return { ...base, texto: `Vence em ${dias} dias`, mostrarData: true, tom: 'proximo' };
  if (dias <= 7) return { ...base, texto: `Vence em ${dias} dias`, mostrarData: true, tom: 'normal' };

  return { ...base, texto: `Entrega ${dataCurta}`, mostrarData: false, tom: 'normal' };
};

/* =============== */
/*   Componente    */
/* =============== */

export default function Ticket({
  id,
  titulo,
  descricao,
  status,
  prioridade = 'Média',
  categoria,
  prazo,
  responsavel,
  transferenciaParaNome,
  transferenciaMotivo,
  aoIniciarArrasto,
  aoEditar,
  aoExcluir,
  confirmandoExclusao,
  aoMudarPrioridade,
  podeDecidirTransferencia,
  aoAprovarTransferencia,
  aoRecusarTransferencia,
}: TicketProps) {
  const classeBordaStatus =
    status === 'Pendentes'
      ? estilos.bordaPendente
      : status === 'Em Andamento'
      ? estilos.bordaAndamento
      : status === 'Concluídos'
      ? estilos.bordaConcluido
      : estilos.bordaTransferencia;

  const classePrioridade =
    prioridade === 'Alta'
      ? estilos.prioridadeAlta
      : prioridade === 'Média'
      ? estilos.prioridadeMedia
      : estilos.prioridadeBaixa;

  const infoPrazo = prazo ? descreverPrazo(prazo, status === 'Concluídos') : null;

  return (
    <article
      className={`${estilos.ticket} ${classeBordaStatus}`}
      draggable={Boolean(aoIniciarArrasto)}
      onDragStart={aoIniciarArrasto}
    >
      <div className={estilos.cabecalho}>
        <div className={estilos.grupoEsquerda}>
          <span className={estilos.codigo}>#{id}</span>
          {categoria && (
            <span className={estilos.categoria}>
              <Tag size={14} />
              {categoria}
            </span>
          )}
        </div>

        <span
          className={`${estilos.badgePrioridade} ${classePrioridade}`}
          onClick={aoMudarPrioridade}
          style={{ cursor: aoMudarPrioridade ? 'pointer' : 'default' }}
          title="Clique para alterar a prioridade"
        >
          <Flag size={14} />
          {prioridade}
        </span>
      </div>

      <h4 className={estilos.titulo}>{titulo}</h4>
      {descricao && <p className={estilos.descricao}>{descricao}</p>}

      {infoPrazo && (
        <div
          className={`${estilos.linhaPrazo} ${CLASSE_TOM_PRAZO[infoPrazo.tom]}`}
          title={infoPrazo.completo}
        >
          <Calendar size={14} />
          <span>{infoPrazo.texto}</span>
          {infoPrazo.mostrarData && <span className={estilos.dataExata}>· {infoPrazo.data}</span>}
        </div>
      )}

      {status === 'Transferência' && (transferenciaParaNome || transferenciaMotivo) && (
        <div className={estilos.linhaTransferencia} title={transferenciaMotivo ?? undefined}>
          <ArrowRightLeft size={14} />
          <span>
            {transferenciaParaNome ? `Para ${transferenciaParaNome}` : 'Transferência pendente'}
            {transferenciaMotivo ? ` · ${transferenciaMotivo}` : ''}
          </span>
        </div>
      )}

      <div className={estilos.rodape}>
        <div className={estilos.infoFuncionario}>
          <div className={estilos.avatarContainer}>
            {responsavel ? (
              <InitialsAvatar nome={responsavel} seed={responsavel} tamanho={36} />
            ) : (
              <User size={22} />
            )}
          </div>
          <span className={estilos.nomeFuncionario}>
            {responsavel || 'Não atribuído'}
          </span>
        </div>

        <div className={estilos.acoes}>
          {podeDecidirTransferencia && aoAprovarTransferencia && aoRecusarTransferencia && (
            <>
              <button
                type="button"
                className={`${estilos.botaoIcone} ${estilos.botaoIconeAprovar}`}
                onClick={aoAprovarTransferencia}
                title="Aceitar transferência"
                aria-label="Aceitar transferência"
              >
                <Check size={17} strokeWidth={2.6} />
              </button>
              <button
                type="button"
                className={`${estilos.botaoIcone} ${estilos.botaoIconeRecusar}`}
                onClick={aoRecusarTransferencia}
                title="Recusar transferência"
                aria-label="Recusar transferência"
              >
                <X size={17} strokeWidth={2.6} />
              </button>
            </>
          )}

          {aoEditar && (
            <button
              type="button"
              className={estilos.botaoIcone}
              onClick={aoEditar}
              title="Editar ticket"
              aria-label="Editar ticket"
            >
              <Pencil size={17} strokeWidth={2.2} />
            </button>
          )}

          {aoExcluir && (
            <button
              type="button"
              className={`${estilos.botaoIcone} ${estilos.botaoIconeExcluir} ${
                confirmandoExclusao ? estilos.botaoIconeConfirmando : ''
              }`}
              onClick={aoExcluir}
              title={confirmandoExclusao ? 'Confirmar exclusão' : 'Excluir ticket'}
              aria-label={confirmandoExclusao ? 'Confirmar exclusão' : 'Excluir ticket'}
            >
              <Trash2 size={17} strokeWidth={2.2} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}