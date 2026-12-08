'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import styles from './to-do.module.css';
import Ticket, { PrioridadeTicket, StatusTicket } from '@/src/components/ui/ticket/ticket';
import { ticketService } from '@/src/services/ticketService';
import { projetoService } from '@/src/services/projetoService';
import { UsuarioService } from '@/src/services/UsuarioService';
import { tipoTicketService } from '@/src/services/tipoTicketService';
import { CustomDatePicker } from '@/src/components/ui/date/CustomDatePicker';
import CustomSelect from '@/src/components/ui/select/CustomSelect';
import { ApiStatusState } from '@/src/components/ui/api-status/ApiStatusState';
import { createPortal } from 'react-dom';
import { ArrowLeftRight, CircleCheck, ClipboardList, LoaderCircle, Pencil, Plus, X } from 'lucide-react';
import { obterUsuarioIdLogado, usuarioEhTechLead } from '@/src/utils/auth';
import { TicketResponse } from '@/src/@types/ticket';
import { Projeto } from '@/src/@types/projeto';
import { TipoTicket } from '@/src/@types/tipo-ticket';

type SituacaoPrazo =
  | 'sem-prazo'
  | 'atrasado'
  | 'vence-hoje'
  | 'em-breve'
  | 'no-prazo'
  | 'entregue-atrasado';

type FiltroVisual = 'ativos' | 'atrasados';

const OPCOES_FILTRO: { value: FiltroVisual; label: string }[] = [
  { value: 'ativos', label: 'Ativos' },
  { value: 'atrasados', label: 'Atrasados' },
];

const ICONES_COLUNA: Record<StatusTicket, React.ReactNode> = {
  'Pendentes': <ClipboardList size={17} strokeWidth={2.4} className={styles.iconeColuna} />,
  'Em Andamento': <LoaderCircle size={17} strokeWidth={2.4} className={styles.iconeColuna} />,
  'Concluídos': <CircleCheck size={17} strokeWidth={2.4} className={styles.iconeColuna} />,
  'Transferência': <ArrowLeftRight size={17} strokeWidth={2.4} className={styles.iconeColuna} />,
};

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
  criacao?: string;
  transferenciaParaNome?: string;
  transferenciaMotivo?: string;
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
// (seed do banco: 1=Concluido, 2=Em Andamento, 3=Pendente, 4=Transferencia)
const MAPA_ID_PARA_STATUS: Record<number, StatusTicket> = {
  1: 'Concluídos',
  2: 'Em Andamento',
  3: 'Pendentes',
  4: 'Transferência',
};

// Converte o nome da coluna na tela para o statusTicketId esperado na API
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

const obterIdProjeto = (projeto: Projeto): string => {
  const bruto = (projeto as any).projetoId ?? (projeto as any).id ?? '';
  return String(bruto);
};

const obterNomeProjeto = (projeto: Projeto): string => {
  return String((projeto as any).nomeProjeto ?? (projeto as any).nome ?? 'Projeto sem nome');
};

// O back serializa "usuariosId"; versões antigas usavam "usuariosIds"
const obterUsuariosProjetoIds = (projeto: Projeto): unknown[] => {
  const brutos = (projeto as any).usuariosId ?? (projeto as any).usuariosIds;
  return Array.isArray(brutos) ? brutos : [];
};

// O usuário participa do projeto se for o autor ou estiver em usuariosId
const usuarioPertenceAoProjeto = (projeto: Projeto, usuarioLogadoId?: string | null): boolean => {
  const idAlvo = normalizarId(usuarioLogadoId);
  if (!idAlvo) return true;

  if (normalizarId((projeto as any).autorId) === idAlvo) return true;

  return obterUsuariosProjetoIds(projeto).some(
    (id) => normalizarId(String(id)) === idAlvo
  );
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

// Data de hoje (AAAA-MM-DD) no fuso local, usada como mínimo no prazo de novos tickets
const chaveHojeLocal = (): string => {
  const agora = new Date();
  return `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(
    agora.getDate()
  ).padStart(2, '0')}`;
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

const PESO_PRIORIDADE: Record<PrioridadeTicket, number> = {
  Alta: 3,
  Média: 2,
  Baixa: 1,
};

// Ordenação automática das colunas: prioridade, prazo mais próximo e criação mais antiga
const ordenarTickets = (lista: ItemTicket[]): ItemTicket[] =>
  [...lista].sort((a, b) => {
    const pesoA = PESO_PRIORIDADE[a.prioridade] ?? 0;
    const pesoB = PESO_PRIORIDADE[b.prioridade] ?? 0;
    if (pesoA !== pesoB) return pesoB - pesoA;

    const prazoA = paraChaveDiaLocal(a.prazo);
    const prazoB = paraChaveDiaLocal(b.prazo);
    if (prazoA && prazoB && prazoA !== prazoB) return prazoA < prazoB ? -1 : 1;
    if (prazoA && !prazoB) return -1;
    if (!prazoA && prazoB) return 1;

    return (a.criacao ?? '').localeCompare(b.criacao ?? '');
  });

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
  const [filtro, setFiltro] = useState<FiltroVisual>('ativos');
  const [ticketArrastadoId, setTicketArrastadoId] = useState<string | null>(null);
  const [colunaEmFoco, setColunaEmFoco] = useState<StatusTicket | null>(null);
  const [tickets, setTickets] = useState<ItemTicket[]>([]);
  const [ticketsApi, setTicketsApi] = useState<Record<string, TicketResponse>>({});

  const [projetos, setProjetos] = useState<Projeto[]>([]);
  const [projetoAtualId, setProjetoAtualId] = useState<string | null>(null);
  const [carregandoTela, setCarregandoTela] = useState(true);

  // Deep link vindo de DetalhesProjeto: /to-do/projetoId=<id>
  const params = useParams<{ id?: string[] }>();
  const router = useRouter();
  const projetoIdDaUrl = useMemo(() => {
    const segmento = params?.id?.[0] ?? '';
    let decodificado = segmento;
    try {
      decodificado = decodeURIComponent(segmento);
    } catch {
      // segmento malformado: usa como veio
    }
    return decodificado.startsWith('projetoId=')
      ? decodificado.slice('projetoId='.length)
      : '';
  }, [params?.id]);

  // Avisos visíveis na tela (a tela não apaga os tickets em silêncio)
  const [avisoTela, setAvisoTela] = useState<string | null>(null);
  const [erroTickets, setErroTickets] = useState<string | null>(null);

  // Estados da edição inline na própria tela
  const [ticketEditandoId, setTicketEditandoId] = useState<string | null>(null);
  const [nomeEditando, setNomeEditando] = useState('');
  const [descricaoEditando, setDescricaoEditando] = useState('');
  const [prioridadeEditando, setPrioridadeEditando] = useState<PrioridadeTicket>('Média');
  const [statusEditando, setStatusEditando] = useState<StatusTicket>('Pendentes');
  const [projetoEditandoId, setProjetoEditandoId] = useState('');
  const [prazoEditando, setPrazoEditando] = useState('');
  const [responsavelEditandoId, setResponsavelEditandoId] = useState('');
  const [tipoEditandoId, setTipoEditandoId] = useState<number>(TIPO_TICKET_PADRAO_ID);
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);
  const [confirmandoDeleteId, setConfirmandoDeleteId] = useState<string | null>(null);

  // Estados do formulário de criação de ticket
  const [criandoStatus, setCriandoStatus] = useState<StatusTicket | null>(null);
  const [novoTitulo, setNovoTitulo] = useState('');
  const [novaDescricao, setNovaDescricao] = useState('');
  const [novaPrioridade, setNovaPrioridade] = useState<PrioridadeTicket>('Média');
  const [novoPrazo, setNovoPrazo] = useState('');
  const [novoTipoId, setNovoTipoId] = useState<number>(TIPO_TICKET_PADRAO_ID);
  const [novoResponsavelId, setNovoResponsavelId] = useState('');
  const [salvandoNovo, setSalvandoNovo] = useState(false);

  // Estados do painel de transferência
  const [ticketTransferindoId, setTicketTransferindoId] = useState<string | null>(null);
  const [destinoTransferenciaId, setDestinoTransferenciaId] = useState('');
  const [motivoTransferencia, setMotivoTransferencia] = useState('');
  const [salvandoTransferencia, setSalvandoTransferencia] = useState(false);

  // Perfil e id lidos no cliente (evita divergência de hidratação)
  const [ehTechLead, setEhTechLead] = useState(false);
  const [usuarioLogadoId, setUsuarioLogadoId] = useState('');

  // Dados de apoio dos seletores: tipos de ticket e nomes dos funcionários
  const [tiposTicket, setTiposTicket] = useState<TipoTicket[]>([]);
  const [usuariosPorId, setUsuariosPorId] = useState<Record<string, string>>({});

  const projetoAtual = projetos.find((p) => obterIdProjeto(p) === projetoAtualId);

  const opcoesProjeto = useMemo(
    () =>
      projetos.map((proj) => ({
        value: obterIdProjeto(proj),
        label: obterNomeProjeto(proj),
      })),
    [projetos]
  );

  // Membros do projeto aberto: usuariosId + autor
  const membrosProjeto = useMemo(() => {
    if (!projetoAtual) return null;

    const conjunto = new Set<string>(
      obterUsuariosProjetoIds(projetoAtual).map((id) => normalizarId(String(id)))
    );

    const autor = normalizarId((projetoAtual as any).autorId);
    if (autor) conjunto.add(autor);

    return conjunto;
  }, [projetoAtual]);

  // Junta os nomes conhecidos (API de usuários + responsáveis/colaboradores dos tickets)
  const nomesConhecidos = useMemo(() => {
    const mapa: Record<string, string> = { ...usuariosPorId };

    Object.values(ticketsApi).forEach((item) => {
      if (item.usuarioResponsavel && item.nomeUsuarioResponsavel) {
        const chave = normalizarId(item.usuarioResponsavel);
        if (!mapa[chave]) mapa[chave] = item.nomeUsuarioResponsavel;
      }

      item.colaboradores?.forEach((colaborador) => {
        const chave = normalizarId(colaborador.usuarioId);
        if (!mapa[chave]) mapa[chave] = colaborador.nomeUsuario;
      });
    });

    return mapa;
  }, [usuariosPorId, ticketsApi]);

  // Opções de responsável: só membros do projeto aberto (o back-end recusa outros)
  const membrosDoProjeto = useMemo(() => {
    if (!projetoAtual) return [];

    const ids = new Set<string>(
      obterUsuariosProjetoIds(projetoAtual).map((id) => normalizarId(String(id)))
    );

    const autor = normalizarId((projetoAtual as any).autorId);
    if (autor) ids.add(autor);

    return Array.from(ids)
      .map((id) => ({ id, nome: nomesConhecidos[id] ?? id }))
      .sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
  }, [projetoAtual, nomesConhecidos]);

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
        descricao: item.descricao ?? '',
        status,
        prioridade: MAPA_PRIORIDADE[item.prioridade] ?? 'Média',
        prazo: item.dataPrazo ?? undefined,
        situacaoPrazo: infoPrazo.situacao,
        rotuloPrazo: infoPrazo.rotulo,
        responsavel: item.nomeUsuarioResponsavel ?? 'Sem responsável',
        criacao: item.dataCriacao,
        transferenciaParaNome: item.nomeTransferenciaParaUsuario ?? undefined,
        transferenciaMotivo: item.transferenciaMotivo ?? undefined,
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

      // Há projetos permitidos: abre o projeto da URL (se permitido) ou o primeiro
      if (projetosPermitidos.length > 0) {
        const projetoDaUrl = projetoIdDaUrl
          ? projetosPermitidos.find(
              (proj) => obterIdProjeto(proj) === projetoIdDaUrl
            )
          : undefined;
        const idInicial = obterIdProjeto(projetoDaUrl ?? projetosPermitidos[0]);
        setProjetoAtualId(idInicial);
        await carregarTickets(idInicial);

        // Mantém a URL apontando para o projeto realmente aberto
        if (!projetoDaUrl) {
          router.replace(`/to-do/projetoId=${encodeURIComponent(idInicial)}`);
        }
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

    inicializarTela().finally(() => {
      if (ativo) setCarregandoTela(false);
    });

    return () => {
      ativo = false;
    };
  }, [carregarTickets, projetoIdDaUrl, router]);

  // Carrega os tipos de ticket e os nomes dos funcionários usados nos seletores
  useEffect(() => {
    let ativo = true;

    const carregarApoio = async () => {
      try {
        const tipos = await tipoTicketService.listarTipos();
        if (ativo) setTiposTicket(tipos);
      } catch (erro) {
        console.error('Erro ao carregar tipos de ticket:', erro);
      }

      try {
        const usuarios = await UsuarioService.ListarUsuarios();
        if (ativo) {
          setUsuariosPorId(
            Object.fromEntries(
              usuarios.map((u) => [normalizarId(u.usuarioId), u.nomeUsuario])
            )
          );
        }
      } catch (erro) {
        console.error('Erro ao carregar funcionários:', erro);
      }
    };

    carregarApoio();

    return () => {
      ativo = false;
    };
  }, []);

  // Lê o perfil e o id do token só no cliente, depois da hidratação
  useEffect(() => {
    setEhTechLead(usuarioEhTechLead());
    setUsuarioLogadoId(normalizarId(obterUsuarioIdLogado()));
  }, []);

  // Troca o projeto ativo apenas se estiver na lista permitida ao usuário
  const selecionarProjeto = async (novoProjetoId: string) => {
    const permitido = projetos.some((p) => obterIdProjeto(p) === novoProjetoId);
    if (!permitido) return;

    setProjetoAtualId(novoProjetoId);
    setConfirmandoDeleteId(null);
    setTicketEditandoId(null);
    setCriandoStatus(null);
    setTicketTransferindoId(null);
    router.replace(`/to-do/projetoId=${encodeURIComponent(novoProjetoId)}`);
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

  // Funções de Drag and Drop
  const iniciarArrasto = (id: string) => {
    setTicketArrastadoId(id);
  };

  const permitirSoltar = (e: React.DragEvent<HTMLDivElement>, statusColuna: StatusTicket) => {
    // Transferência exige destino e aprovação: só pelo botão do card
    if (statusColuna === 'Transferência') return;

    e.preventDefault();
    if (colunaEmFoco !== statusColuna) {
      setColunaEmFoco(statusColuna);
    }
  };

  const soltarNaColuna = (statusDestino: StatusTicket) => {
    if (!ticketArrastadoId) return;

    // Drop na coluna Transferência é ignorado: use o botão "Transferir" do card
    if (statusDestino === 'Transferência') {
      setTicketArrastadoId(null);
      setColunaEmFoco(null);
      return;
    }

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
        descricao: original.descricao,
        prioridade: MAPA_PRIORIDADE_PARA_ID[novaPrioridade],
        dataPrazo: original.dataPrazo,
        dataEntrega: original.dataEntrega,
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

  // Preenche o formulário inline com os dados atuais do ticket selecionado
  const iniciarEdicaoTicket = (id: string) => {
    const ticketAtual = tickets.find((t) => t.id === id);
    const original = ticketsApi[id];
    if (!ticketAtual || !original) return;

    setTicketEditandoId(id);
    setNomeEditando(original.nomeTicket);
    setDescricaoEditando(original.descricao ?? '');
    setPrioridadeEditando(ticketAtual.prioridade);
    setStatusEditando(ticketAtual.status);
    setProjetoEditandoId(original.projetoId);
    setPrazoEditando(paraInputDate(original.dataPrazo));
    setResponsavelEditandoId(original.usuarioResponsavel ? normalizarId(original.usuarioResponsavel) : '');
    setTipoEditandoId(original.tipoTicketId);
    setConfirmandoDeleteId(null);
    setCriandoStatus(null);
    setTicketTransferindoId(null);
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

    const novaDataPrazo = paraIsoPrazo(prazoEditando);
    const chaveCriacao = paraChaveDiaLocal(original.dataCriacao);
    const chavePrazoEscolhido = paraChaveDiaLocal(novaDataPrazo);

    if (chaveCriacao && chavePrazoEscolhido && chavePrazoEscolhido < chaveCriacao) {
      window.alert('O prazo não pode ser anterior à data de criação do ticket.');
      return;
    }

    setSalvandoEdicao(true);
    try {
      const projetoDestino = projetoEditandoId || original.projetoId;
      const estaConcluidoDestino = statusEditando === 'Concluídos';

      await ticketService.atualizarTicket(Number(ticketEditandoId), {
        nomeTicket: nomeEditando.trim(),
        descricao: descricaoEditando.trim() || null,
        prioridade: MAPA_PRIORIDADE_PARA_ID[prioridadeEditando],
        dataPrazo: novaDataPrazo,
        dataEntrega: estaConcluidoDestino ? (original.dataEntrega ?? new Date().toISOString()) : null,
        usuarioResponsavel: responsavelEditandoId || null,
        projetoId: projetoDestino,
        tipoTicketId: tipoEditandoId,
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

  // ===== Transferência (pedido, aprovação e recusa) =====

  const abrirTransferencia = (id: string) => {
    if (!ticketsApi[id]) return;

    setTicketEditandoId(null);
    setConfirmandoDeleteId(null);
    setCriandoStatus(null);
    setTicketTransferindoId(id);
    setDestinoTransferenciaId('');
    setMotivoTransferencia('');
  };

  const cancelarTransferencia = () => {
    setTicketTransferindoId(null);
    setSalvandoTransferencia(false);
  };

  const enviarTransferencia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketTransferindoId) return;

    if (!destinoTransferenciaId) {
      window.alert('Escolha o colaborador de destino.');
      return;
    }

    setSalvandoTransferencia(true);
    try {
      await ticketService.solicitarTransferencia(Number(ticketTransferindoId), {
        usuarioDestinoId: destinoTransferenciaId,
        motivo: motivoTransferencia.trim() || null,
      });

      setTicketTransferindoId(null);
      await carregarTickets(projetoAtualId);
    } catch (erro: any) {
      console.error('Erro ao pedir transferência:', erro);
      window.alert(erro?.message ?? 'Erro ao pedir transferência.');
    } finally {
      setSalvandoTransferencia(false);
    }
  };

  const decidirTransferencia = async (id: string, aprovar: boolean) => {
    try {
      if (aprovar) {
        await ticketService.aprovarTransferencia(Number(id));
      } else {
        await ticketService.recusarTransferencia(Number(id));
      }
      await carregarTickets(projetoAtualId);
    } catch (erro: any) {
      console.error('Erro ao decidir transferência:', erro);
      window.alert(erro?.message ?? 'Erro ao decidir transferência.');
    }
  };

  // Só o responsável atual ou um Tech Lead podem pedir a transferência (mesma regra do back-end)
  const podeTransferirTicket = (id: string) => {
    if (ehTechLead) return true;

    const responsavel = normalizarId(ticketsApi[id]?.usuarioResponsavel);
    return Boolean(responsavel) && responsavel === usuarioLogadoId;
  };

  // Move o ticket para a etapa anterior do fluxo e persiste no banco
  // (iniciar e concluir são feitos por drag and drop)
  const voltarTicket = (id: string) => {
    const ticketAtual = tickets.find((t) => t.id === id);
    if (!ticketAtual) return;

    if (ticketAtual.status === 'Concluídos') {
      atualizarStatusTicket(id, 'Em Andamento');
    } else if (ticketAtual.status === 'Em Andamento' || ticketAtual.status === 'Transferência') {
      atualizarStatusTicket(id, 'Pendentes');
    }
  };

  // Abre o formulário de criação já com o status da coluna escolhida
  const abrirCriacaoTicket = (statusDestino: StatusTicket) => {
    if (!projetoAtualId) {
      window.alert('Selecione um projeto antes de adicionar um ticket.');
      return;
    }

    setTicketEditandoId(null);
    setConfirmandoDeleteId(null);
    setTicketTransferindoId(null);
    setCriandoStatus(statusDestino);
    setNovoTitulo('');
    setNovaDescricao('');
    setNovaPrioridade('Média');
    setNovoPrazo('');
    setNovoTipoId(tiposTicket[0]?.tipoTicketId ?? TIPO_TICKET_PADRAO_ID);
    setNovoResponsavelId('');
  };

  const cancelarCriacaoTicket = () => {
    setCriandoStatus(null);
    setSalvandoNovo(false);
  };

  const modalAberto = Boolean(criandoStatus || ticketEditandoId || ticketTransferindoId);

  useEffect(() => {
    if (!modalAberto) return;

    const aoPressionarEsc = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (criandoStatus) {
        cancelarCriacaoTicket();
      } else if (ticketTransferindoId) {
        cancelarTransferencia();
      } else if (ticketEditandoId) {
        cancelarEdicaoTicket();
      }
    };

    document.addEventListener('keydown', aoPressionarEsc);
    return () => document.removeEventListener('keydown', aoPressionarEsc);
  }, [modalAberto, criandoStatus, ticketEditandoId, ticketTransferindoId]);

  // Cria o ticket no projeto aberto via POST /api/Ticket
  const criarTicketNoProjeto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projetoAtualId || !criandoStatus) return;

    if (!novoTitulo.trim()) {
      window.alert('Informe o título do ticket.');
      return;
    }

    const dataPrazoIso = novoPrazo.trim() ? paraIsoPrazo(novoPrazo) : null;
    if (novoPrazo.trim() && !dataPrazoIso) {
      window.alert('Data de prazo inválida. Use o formato AAAA-MM-DD.');
      return;
    }

    const chavePrazo = paraChaveDiaLocal(dataPrazoIso);
    if (chavePrazo && chavePrazo < chaveHojeLocal()) {
      window.alert('O prazo não pode ser anterior a hoje.');
      return;
    }

    setSalvandoNovo(true);
    try {
      await ticketService.criarTicket({
        nomeTicket: novoTitulo.trim(),
        descricao: novaDescricao.trim() || null,
        prioridade: MAPA_PRIORIDADE_PARA_ID[novaPrioridade],
        dataPrazo: dataPrazoIso,
        usuarioResponsavel: novoResponsavelId || null,
        projetoId: projetoAtualId,
        tipoTicketId: novoTipoId,
        statusTicketId: MAPA_STATUS_PARA_ID[criandoStatus],
      });

      setCriandoStatus(null);
      await carregarTickets(projetoAtualId);
    } catch (erro: any) {
      console.error('Erro ao criar ticket:', erro);
      window.alert(erro?.message ?? 'Erro ao criar ticket.');
    } finally {
      setSalvandoNovo(false);
    }
  };

  // Filtros locais: projeto aberto, participação do responsável no projeto e situação de prazo
  const ticketVisivel = (ticket: ItemTicket) => {
    const dadosApi = ticketsApi[ticket.id];
    if (!dadosApi) return true; // ticket criado localmente, ainda sem dados da API

    if (projetoAtualId && normalizarId(dadosApi.projetoId) !== normalizarId(projetoAtualId)) {
      return false;
    }

    // Esconde tickets cujo responsável não participa do projeto (tickets sem responsável continuam visíveis)
    if (membrosProjeto && dadosApi.usuarioResponsavel) {
      if (!membrosProjeto.has(normalizarId(dadosApi.usuarioResponsavel))) return false;
    }

    if (filtro === 'atrasados') {
      return ticket.situacaoPrazo === 'atrasado';
    }

    return true;
  };

  const listarPorStatus = (statusColuna: StatusTicket) => {
    if (filtro === 'ativos' && statusColuna === 'Concluídos') {
      return [];
    }
    return ordenarTickets(
      tickets.filter((t) => t.status === statusColuna && ticketVisivel(t))
    );
  };

  const nomeProjeto = projetoAtual
    ? obterNomeProjeto(projetoAtual)
    : projetoAtualId
      ? Object.values(ticketsApi).find(
          (t) => normalizarId(t.projetoId) === normalizarId(projetoAtualId)
        )?.nomeProjeto
      : undefined;

  const ticketTransferindo = ticketTransferindoId
    ? ticketsApi[ticketTransferindoId]
    : undefined;
  const responsavelAtualTransferencia = normalizarId(ticketTransferindo?.usuarioResponsavel);
  const candidatosTransferencia = membrosDoProjeto.filter(
    (membro) => normalizarId(membro.id) !== responsavelAtualTransferencia
  );

  const colunas: { titulo: StatusTicket }[] = [
    { titulo: 'Pendentes' },
    { titulo: 'Em Andamento' },
    { titulo: 'Concluídos' },
    { titulo: 'Transferência' },
  ];

  return (
    <>
      <header className="header-projetos">
        <h1>To-Do List</h1>
      </header>

      <div className={styles.projectBar}>
        <h2>{nomeProjeto ?? 'Nenhum projeto atribuído'}</h2>

        <div className={styles.projectActions}>
          <div className={styles.filtroSelect}>
            <CustomSelect
              name="filtroToDo"
              options={OPCOES_FILTRO}
              value={filtro}
              onChange={(valor) => setFiltro(valor as FiltroVisual)}
              placeholder="Filtro"
              dropdownTitle="Filtrar tickets"
            />
          </div>

          <div className={styles.projetoSelect}>
            <CustomSelect
              name="projetoToDo"
              options={opcoesProjeto}
              value={projetoAtualId ?? ""}
              onChange={selecionarProjeto}
              placeholder="Trocar Projeto"
              dropdownTitle="Trocar Projeto"
            />
          </div>
        </div>
      </div>

      {avisoTela && <p role="alert" className={styles.avisoTela}>{avisoTela}</p>}
      {erroTickets && <p role="alert" className={styles.avisoTela}>{erroTickets}</p>}

      {criandoStatus &&
        createPortal(
          <div className={styles.modalBackdrop}>
            <form onSubmit={criarTicketNoProjeto} className={styles.modalCard}>
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <ClipboardList size={22} strokeWidth={2.2} aria-hidden="true" />
                  <h2 className={styles.modalTitle}>Novo Ticket · {criandoStatus}</h2>
                </div>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={cancelarCriacaoTicket}
                  aria-label="Fechar modal de criação"
                >
                  <X size={18} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.camposEdicao}>
                  <input
                    type="text"
                    className={styles.inputEdicao}
                    value={novoTitulo}
                    onChange={(e) => setNovoTitulo(e.target.value)}
                    placeholder="Título do ticket"
                    autoFocus
                  />

                  <textarea
                    className={styles.textareaEdicao}
                    value={novaDescricao}
                    onChange={(e) => setNovaDescricao(e.target.value)}
                    placeholder="Descrição (opcional, até 500 caracteres)"
                    maxLength={500}
                    rows={3}
                  />

                  <select
                    className={styles.selectEdicao}
                    value={novaPrioridade}
                    onChange={(e) => setNovaPrioridade(e.target.value as PrioridadeTicket)}
                    aria-label="Prioridade do ticket"
                  >
                    <option value="Baixa">Baixa</option>
                    <option value="Média">Média</option>
                    <option value="Alta">Alta</option>
                  </select>

                  <select
                    className={styles.selectEdicao}
                    value={novoTipoId}
                    onChange={(e) => setNovoTipoId(Number(e.target.value))}
                    aria-label="Tipo do ticket"
                  >
                    {tiposTicket.length === 0 && (
                      <option value={TIPO_TICKET_PADRAO_ID}>Tipo padrão</option>
                    )}
                    {tiposTicket.map((tipo) => (
                      <option key={tipo.tipoTicketId} value={tipo.tipoTicketId}>
                        {tipo.nomeTipoTicket}
                      </option>
                    ))}
                  </select>

                  <select
                    className={styles.selectEdicao}
                    value={novoResponsavelId}
                    onChange={(e) => setNovoResponsavelId(e.target.value)}
                    aria-label="Responsável do ticket"
                  >
                    <option value="">Sem responsável</option>
                    {membrosDoProjeto.map((membro) => (
                      <option key={membro.id} value={membro.id}>
                        {membro.nome}
                      </option>
                    ))}
                  </select>

                  <div className={styles.campoDataEdicao}>
                    <CustomDatePicker
                      value={novoPrazo}
                      onChange={setNovoPrazo}
                      minDate={chaveHojeLocal()}
                    />
                  </div>
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  className="button-todo"
                  onClick={cancelarCriacaoTicket}
                  disabled={salvandoNovo}
                >
                  Cancelar
                </button>

                <button type="submit" className="big-button" disabled={salvandoNovo}>
                  <span>{salvandoNovo ? 'Criando...' : 'Criar'}</span>
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {ticketEditandoId &&
        createPortal(
          <div className={styles.modalBackdrop}>
            <form onSubmit={salvarEdicaoTicket} className={styles.modalCard}>
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <Pencil size={22} strokeWidth={2.2} aria-hidden="true" />
                  <h2 className={styles.modalTitle}>Editar Ticket · #{ticketEditandoId}</h2>
                </div>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={cancelarEdicaoTicket}
                  aria-label="Fechar modal de edição"
                >
                  <X size={18} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.camposEdicao}>
            <input
              type="text"
              className={styles.inputEdicao}
              value={nomeEditando}
              onChange={(e) => setNomeEditando(e.target.value)}
              placeholder="Título do ticket"
            />

            <textarea
              className={styles.textareaEdicao}
              value={descricaoEditando}
              onChange={(e) => setDescricaoEditando(e.target.value)}
              placeholder="Descrição (opcional, até 500 caracteres)"
              maxLength={500}
              rows={2}
            />

            <select
              className={styles.selectEdicao}
              value={statusEditando}
              onChange={(e) => setStatusEditando(e.target.value as StatusTicket)}
            >
              <option value="Pendentes">Pendentes</option>
              <option value="Em Andamento">Em Andamento</option>
              <option value="Concluídos">Concluídos</option>
              {ticketEditandoId && ticketsApi[ticketEditandoId]?.transferenciaParaUsuarioId && (
                <option value="Transferência">Transferência</option>
              )}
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

            <select
              className={styles.selectEdicao}
              value={tipoEditandoId}
              onChange={(e) => setTipoEditandoId(Number(e.target.value))}
              aria-label="Tipo do ticket"
            >
              {!tiposTicket.some((tipo) => tipo.tipoTicketId === tipoEditandoId) && (
                <option value={tipoEditandoId}>
                  {ticketsApi[ticketEditandoId]?.nomeTipoTicket ?? `Tipo ${tipoEditandoId}`}
                </option>
              )}
              {tiposTicket.map((tipo) => (
                <option key={tipo.tipoTicketId} value={tipo.tipoTicketId}>
                  {tipo.nomeTipoTicket}
                </option>
              ))}
            </select>

            <select
              className={styles.selectEdicao}
              value={responsavelEditandoId}
              onChange={(e) => setResponsavelEditandoId(e.target.value)}
              aria-label="Responsável do ticket"
            >
              <option value="">Sem responsável</option>
              {membrosDoProjeto.map((membro) => (
                <option key={membro.id} value={membro.id}>
                  {membro.nome}
                </option>
              ))}
              {responsavelEditandoId &&
                !membrosDoProjeto.some((membro) => membro.id === responsavelEditandoId) && (
                  <option value={responsavelEditandoId}>
                    {ticketsApi[ticketEditandoId]?.nomeUsuarioResponsavel ?? responsavelEditandoId}
                  </option>
                )}
            </select>

            <div className={styles.campoDataEdicao}>
              <CustomDatePicker
                value={prazoEditando}
                onChange={setPrazoEditando}
              />
            </div>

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
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  onClick={() => excluirTicket(ticketEditandoId)}
                  className={`${styles.btnDelete} ${
                    confirmandoDeleteId === ticketEditandoId ? styles.btnDeleteConfirmar : ''
                  }`}
                >
                  {confirmandoDeleteId === ticketEditandoId ? 'Confirmar Excluir' : 'Excluir'}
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
          </div>,
          document.body
        )}

      {ticketTransferindoId &&
        createPortal(
          <div className={styles.modalBackdrop}>
            <form onSubmit={enviarTransferencia} className={styles.modalCard}>
              <div className={styles.modalHeader}>
                <div className={styles.modalTitleGroup}>
                  <ArrowLeftRight size={22} strokeWidth={2.2} aria-hidden="true" />
                  <h2 className={styles.modalTitle}>
                    Pedir Transferência · #{ticketTransferindoId}
                    {ticketTransferindo?.nomeUsuarioResponsavel
                      ? ` · de ${ticketTransferindo.nomeUsuarioResponsavel}`
                      : ''}
                  </h2>
                </div>
                <button
                  type="button"
                  className={styles.modalCloseBtn}
                  onClick={cancelarTransferencia}
                  aria-label="Fechar modal de transferência"
                >
                  <X size={18} strokeWidth={2.4} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.camposEdicao}>
            <select
              className={styles.selectEdicao}
              value={destinoTransferenciaId}
              onChange={(e) => setDestinoTransferenciaId(e.target.value)}
              aria-label="Novo responsável"
            >
              <option value="">Escolha o novo responsável</option>
              {candidatosTransferencia.map((membro) => (
                <option key={membro.id} value={membro.id}>
                  {membro.nome}
                </option>
              ))}
            </select>

            <input
              type="text"
              className={styles.inputEdicao}
              value={motivoTransferencia}
              onChange={(e) => setMotivoTransferencia(e.target.value)}
              placeholder="Motivo da transferência (opcional)"
              maxLength={255}
            />
                </div>
              </div>

              <div className={styles.modalFooter}>
                <button
                  type="button"
                  className="button-todo"
                  onClick={cancelarTransferencia}
                  disabled={salvandoTransferencia}
                >
                  Cancelar
                </button>

                <button type="submit" className="big-button" disabled={salvandoTransferencia}>
                  <span>{salvandoTransferencia ? 'Enviando...' : 'Pedir Transferência'}</span>
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}

      {carregandoTela ? (
        <ApiStatusState loading loadingText="Carregando tickets" />
      ) : (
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
              <div className={styles.colunaHeader}>
                <div className={styles.colunaTitulo}>
                  {ICONES_COLUNA[coluna.titulo]}
                  <h3>{coluna.titulo}</h3>
                  <span className={styles.colunaBadge}>{ticketsDaColuna.length}</span>
                </div>

                {coluna.titulo !== 'Transferência' && (
                  <button
                    type="button"
                    className={styles.btnAddHeader}
                    onClick={() => abrirCriacaoTicket(coluna.titulo)}
                    title={`Adicionar ticket em ${coluna.titulo}`}
                    aria-label={`Adicionar ticket em ${coluna.titulo}`}
                  >
                    <Plus size={15} strokeWidth={2.6} />
                    <span>Ticket</span>
                  </button>
                )}
              </div>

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
                      podeTransferir={
                        (coluna.titulo === 'Pendentes' || coluna.titulo === 'Em Andamento') &&
                        podeTransferirTicket(ticket.id)
                      }
                      aoTransferir={() => abrirTransferencia(ticket.id)}
                      podeDecidirTransferencia={ehTechLead && coluna.titulo === 'Transferência'}
                      aoAprovarTransferencia={() => decidirTransferencia(ticket.id, true)}
                      aoRecusarTransferencia={() => decidirTransferencia(ticket.id, false)}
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
            </div>
          );
        })}
      </section>
      )}
    </>
  );
}
