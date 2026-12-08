"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { Briefcase, Calendar, Code2, Layers, Mail } from "lucide-react";
import { Usuario } from "@/src/@types/usuarioTypes/usuario";
import { cargo } from "@/src/@types/usuarioTypes/cargo";
import { atuacao } from "@/src/@types/usuarioTypes/atuacao";
import { IssueSonar } from "@/src/@types/projetoTypes/sonarqube";
import { usuarioEhTechLead } from "@/src/utils/auth";
import { MetricasService } from "@/src/services/usuarioService/metricasService";
import { AtuacaoService } from "@/src/services/usuarioService/atuacaoService";
import { UsuarioService } from "@/src/services/usuarioService/UsuarioService";
import { cargoService } from "@/src/services/usuarioService/cargoService";
import { sonarQubeFrontService } from "@/src/services/projetoService/sonarQubeService";
import { Metricas } from "@/src/@types/usuarioTypes/metricas";
import { montarSecoesInfoMetrica, serializarMetrica } from "@/src/@types/usuarioTypes/metricasInfo";

const AJUDA_METRICAS = [
  {
    nome: "Qualidade",
    descricao:
      "Consistência das entregas, considerando as issues apontadas pelo SonarQube e o retrabalho gerado.",
  },
  {
    nome: "Quantidade",
    descricao:
      "Volume de tickets concluídos no período avaliado em relação ao esperado para o seu nível.",
  },
  {
    nome: "Velocidade",
    descricao:
      "Rapidez na conclusão dos tickets, comparando o tempo de entrega com os prazos combinados.",
  },
];

type PeriodoHistoricoKey = "90d" | "12m";
type PeriodoKey = "atual" | PeriodoHistoricoKey;

interface PeriodoDados {
  value: PeriodoHistoricoKey;
  label: string;
}

const PERIODOS: PeriodoDados[] = [
  { value: "90d", label: "Últimos 90 dias" },
  { value: "12m", label: "Últimos 12 meses" },
];

// Maior janela usada pelos filtros (12m = 365 dias)
const DIAS_HISTORICO = 365;

interface MetricaDesempenho {
  nome: string;
  valor: number;
  cor: string;
}

interface PerfilInfo {
  nome: string;
  emailGithub: string;
  nomeGithub: string;
  email: string;
}

interface InfoGeral {
  cargo: string;
  especialidade: string;
  tempoEmpresa: string;
  aptidao: string;
}

interface FormEdicao {
  nome: string;
  email: string;
  cargoId: string;
  atuacaoId: string;
  dataAdmissao: string;
}

function formatarTempoEmpresa(dataAdmissao?: string): string {
  if (!dataAdmissao) return "";

  const data = new Date(dataAdmissao);

  if (isNaN(data.getTime())) return "";

  return `Na L4 desde ${data.toLocaleDateString("pt-BR")}`;
}

function normalizarNota(valor?: number | null): number {
  if (valor == null || !Number.isFinite(valor)) return 0;

  return Math.min(100, Math.max(0, Math.round(valor)));
}

function formatarPeriodoMetricas(
  inicio?: Date | string | null,
  fim?: Date | string | null
): string {
  if (!inicio || !fim) return "";

  const i = new Date(inicio);
  const f = new Date(fim);

  if (isNaN(i.getTime()) || isNaN(f.getTime())) return "";

  return `${i.toLocaleDateString("pt-BR")} a ${f.toLocaleDateString("pt-BR")}`;
}

function paraInputDate(valor?: string | null): string {
  if (!valor) return "";

  if (/^\d{4}-\d{2}-\d{2}/.test(valor)) return valor.slice(0, 10);

  const [dia, mes, ano] = valor.split("/");
  return dia && mes && ano ? `${ano}-${mes}-${dia}` : "";
}

function usuarioParaInfo(
  usuario: Usuario,
  nomeCargo?: string | null,
  nomeAtuacao?: string | null
): {
  perfil: PerfilInfo;
  infoGeral: InfoGeral;
} {
  return {
    perfil: {
      nome: usuario.nomeUsuario ?? "",
      emailGithub: usuario.emailGitPrincipal ?? "",
      nomeGithub: usuario.nomeGit ?? "",
      email: usuario.emailPessoal ?? "",
    },

    infoGeral: {
      cargo: nomeCargo ?? usuario.cargo ?? "",
      especialidade: nomeAtuacao ?? usuario.atuacao ?? "",
      tempoEmpresa: formatarTempoEmpresa(usuario.dataAdmissao),
      aptidao: "",
    },
  };
}

/* ------------------------- Histórico de métricas ------------------------- */

function iniciarDia(data: Date): Date {
  const resultado = new Date(data);
  resultado.setHours(0, 0, 0, 0);
  return resultado;
}

function finalizarDia(data: Date): Date {
  const resultado = new Date(data);
  resultado.setHours(23, 59, 59, 999);
  return resultado;
}

function subtrairDias(data: Date, quantidadeDias: number): Date {
  const resultado = new Date(data);
  resultado.setDate(resultado.getDate() - quantidadeDias);
  return resultado;
}

function obterQuantidadeDias(periodo: PeriodoHistoricoKey): number {
  switch (periodo) {
    case "90d":
      return 90;
    case "12m":
      return 365;
  }
}

function obterLimitesPeriodo(periodo: PeriodoHistoricoKey) {
  const hoje = new Date();
  const dataFim = finalizarDia(hoje);
  const dataInicio = iniciarDia(
    subtrairDias(hoje, obterQuantidadeDias(periodo))
  );

  return {
    dataInicio,
    dataFim,
    periodoInicio: dataInicio,
    periodoFim: dataFim,
  };
}

function converterData(valor?: string | Date | null): Date | null {
  if (!valor) return null;

  const data = new Date(valor);

  return Number.isNaN(data.getTime()) ? null : data;
}

function obterDataReferencia(metrica: Metricas): Date | null {
  return (
    converterData(metrica.periodoFim) ?? converterData(metrica.periodoInicio)
  );
}

function filtrarMetricasPorPeriodo(
  historico: Metricas[],
  periodo: PeriodoHistoricoKey
): Metricas[] {
  const limites = obterLimitesPeriodo(periodo);

  return historico.filter((metrica) => {
    // Usa a data final do registro (ou a inicial, se a final não existir)
    // para classificar cada métrica em uma única janela de tempo.
    const dataReferencia =
      converterData(metrica.periodoFim) ??
      converterData(metrica.periodoInicio);

    return Boolean(
      dataReferencia &&
      dataReferencia >= limites.dataInicio &&
      dataReferencia <= limites.dataFim
    );
  });
}

function calcularMedia(valores: Array<number | null | undefined>): number {
  const validos = valores.filter(
    (valor): valor is number =>
      typeof valor === "number" && Number.isFinite(valor)
  );

  if (validos.length === 0) return 0;

  return validos.reduce((total, valor) => total + valor, 0) / validos.length;
}

function calcularMediaMetricas(
  historico: Metricas[],
  periodo: PeriodoHistoricoKey
): Metricas | null {
  const metricasDoPeriodo = filtrarMetricasPorPeriodo(historico, periodo);

  if (metricasDoPeriodo.length === 0) return null;

  const limites = obterLimitesPeriodo(periodo);
  const ultimaMetrica = metricasDoPeriodo[metricasDoPeriodo.length - 1];

  return {
    ...ultimaMetrica,
    qualidadeSonar: calcularMedia(
      metricasDoPeriodo.map((metrica) => metrica.qualidadeSonar)
    ),
    notaQuantidade: calcularMedia(
      metricasDoPeriodo.map((metrica) => metrica.notaQuantidade)
    ),
    notaVelocidade: calcularMedia(
      metricasDoPeriodo.map((metrica) => metrica.notaVelocidade)
    ),
    periodoInicio: limites.periodoInicio,
    periodoFim: limites.periodoFim,
  };
}

function normalizarMetrica(metrica: Metricas): Metricas {
  return {
    ...metrica,
    periodoInicio: new Date(metrica.periodoInicio),
    periodoFim: new Date(metrica.periodoFim),
    dataUltimaQualidadeSonar: metrica.dataUltimaQualidadeSonar
      ? new Date(metrica.dataUltimaQualidadeSonar)
      : null,
    ultimaAtividade: metrica.ultimaAtividade
      ? new Date(metrica.ultimaAtividade)
      : null,
    dataAtualizacao: new Date(metrica.dataAtualizacao),
  };
}

function ordenarHistorico(historico: Metricas[]): Metricas[] {
  return [...historico].sort((a, b) => {
    const dataA = obterDataReferencia(a)?.getTime() ?? 0;
    const dataB = obterDataReferencia(b)?.getTime() ?? 0;

    return dataA - dataB;
  });
}


export function useDetalhesFuncionario() {

  const params = useParams<{ id: string }>();
  const id = params.id;

  const [usuario, setUsuario] = useState<Usuario>();

  // Métrica exibida (atual ou média de um período histórico)
  const [metricas, setMetricas] = useState<Metricas | null>(null);
  const [metricaAtual, setMetricaAtual] = useState<Metricas | null>(null);
  const [historicoMetricas, setHistoricoMetricas] = useState<Metricas[]>([]);
  const [carregandoMetricas, setCarregandoMetricas] = useState(true);

  const [periodoSelecionado, setPeriodoSelecionado] =
    useState<PeriodoKey>("atual");
  const [periodoTemDados, setPeriodoTemDados] = useState<
    Record<PeriodoHistoricoKey, boolean>
  >({
    "90d": false,
    "12m": false,
  });
  const [isPeriodoOpen, setIsPeriodoOpen] = useState(false);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  const [perfilInfo, setPerfilInfo] = useState<PerfilInfo>({
    nome: "",
    emailGithub: "",
    nomeGithub: "",
    email: "",
  });

  const [infoGeral, setInfoGeral] = useState<InfoGeral>({
    cargo: "",
    especialidade: "",
    tempoEmpresa: "",
    aptidao: "",
  });

  const [isAjudaMetricasOpen, setIsAjudaMetricasOpen] = useState(false);
  const [modalInfoAberto, setModalInfoAberto] = useState(false);
  const [isJsonInfoOpen, setIsJsonInfoOpen] = useState(false);
  const [isEditarOpen, setIsEditarOpen] = useState(false);
  const [editando, setEditando] = useState(false);
  const [modalIssuesAberto, setModalIssuesAberto] = useState(false);
  const [issuesSonar, setIssuesSonar] = useState<IssueSonar[]>([]);
  const [carregandoIssues, setCarregandoIssues] = useState(false);
  const [erroIssues, setErroIssues] = useState<string | null>(null);

  const [ehTechLead, setEhTechLead] = useState(false);
  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);
  const [formEdicao, setFormEdicao] = useState<FormEdicao>({
    nome: "",
    email: "",
    cargoId: "",
    atuacaoId: "",
    dataAdmissao: "",
  });
  const [salvandoEdicao, setSalvandoEdicao] = useState(false);
  const [feedbackEdicao, setFeedbackEdicao] = useState<{
    tipo: "sucesso" | "erro";
    texto: string;
  } | null>(null);

  const ajudaMetricasRef = useRef<HTMLDivElement | null>(null);
  const editarRef = useRef<HTMLDivElement | null>(null);
  const periodoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setEhTechLead(true);
  }, []);

  // Funcionário + métrica atual (padrão da tela)
  useEffect(() => {
    if (!id) {
      setErro("ID do funcionário não informado na URL.");
      setCarregando(false);
      return;
    }

    let cancelado = false;

    async function carregar() {
      try {
        setCarregando(true);
        setErro(null);

        const [respUsuario, respMetricas] = await Promise.allSettled([
          UsuarioService.ObterUsuarioPorId(String(id)),
          MetricasService.ObterMetricaPorId(String(id)),
        ]);

        if (cancelado) return;

        if (respUsuario.status === "rejected") {
          throw respUsuario.reason;
        }

        const usuarioCarregado = respUsuario.value;

        const [respCargo, respAtuacao] = await Promise.allSettled([
          usuarioCarregado.cargoId
            ? cargoService.ObterCargoPorId(usuarioCarregado.cargoId)
            : Promise.resolve(null),

          usuarioCarregado.atuacaoId
            ? AtuacaoService.ObterAtuacaoPorId(usuarioCarregado.atuacaoId)
            : Promise.resolve(null),
        ]);

        if (cancelado) return;

        const cargoNome =
          respCargo.status === "fulfilled"
            ? respCargo.value?.nomeCargo ?? null
            : null;

        const atuacaoNome =
          respAtuacao.status === "fulfilled"
            ? respAtuacao.value?.nomeAtuacao ?? null
            : null;

        const { perfil, infoGeral: dadosGerais } = usuarioParaInfo(
          usuarioCarregado,
          cargoNome,
          atuacaoNome
        );

        const atual =
          respMetricas.status === "fulfilled" ? respMetricas.value : null;

        setUsuario(usuarioCarregado);
        setPerfilInfo(perfil);
        setInfoGeral(dadosGerais);
        setMetricaAtual(atual);
        setMetricas(atual);
      } catch (error: unknown) {
        if (!cancelado) {
          setErro(
            error instanceof Error
              ? error.message
              : "Erro ao carregar funcionário."
          );
        }
      } finally {
        if (!cancelado) {
          setCarregando(false);
        }
      }
    }

    carregar();

    return () => {
      cancelado = true;
    };
  }, [id]);

  // Histórico de métricas
  useEffect(() => {
    if (!id) return;

    let cancelado = false;

    async function carregarHistorico() {
      try {
        setCarregandoMetricas(true);

        const historico = await MetricasService.ListarMetricasHistorico({
          usuarioId: String(id),
          nosUltimosDias: DIAS_HISTORICO,
        });

        if (cancelado) return;

        const historicoOrdenado = ordenarHistorico(
          historico.map(normalizarMetrica)
        );

        setHistoricoMetricas(historicoOrdenado);
        setPeriodoTemDados({
          "90d": filtrarMetricasPorPeriodo(historicoOrdenado, "90d").length > 0,
          "12m": filtrarMetricasPorPeriodo(historicoOrdenado, "12m").length > 0,
        });
      } catch (error: unknown) {
        if (cancelado) return;

        console.error("Erro ao carregar histórico de métricas:", error);

        setHistoricoMetricas([]);
        setPeriodoTemDados({ "90d": false, "12m": false });
      } finally {
        if (!cancelado) {
          setCarregandoMetricas(false);
        }
      }
    }

    carregarHistorico();

    return () => {
      cancelado = true;
    };
  }, [id]);

  // Troca a métrica exibida conforme o período selecionado
  useEffect(() => {
    if (periodoSelecionado === "atual") {
      setMetricas(metricaAtual);
      return;
    }

    const media = calcularMediaMetricas(
      historicoMetricas,
      periodoSelecionado
    );

    // Evita manter no gráfico a média do período anterior quando este não tem dados.
    setMetricas(media);
  }, [metricaAtual, historicoMetricas, periodoSelecionado, periodoTemDados]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;

      if (
        ajudaMetricasRef.current &&
        !ajudaMetricasRef.current.contains(target)
      ) {
        setIsAjudaMetricasOpen(false);
      }

      if (editarRef.current && !editarRef.current.contains(target)) {
        setIsEditarOpen(false);
      }

      if (periodoRef.current && !periodoRef.current.contains(target)) {
        setIsPeriodoOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!modalIssuesAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalIssuesAberto(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalIssuesAberto]);

  useEffect(() => {
    if (!modalInfoAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalInfoAberto(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalInfoAberto]);

  useEffect(() => {
    if (!modalIssuesAberto || !id) return;

    let cancelado = false;

    async function carregarIssues() {
      try {
        setCarregandoIssues(true);
        setErroIssues(null);

        const lista = await sonarQubeFrontService.listarIssuesFuncionario(
          String(id)
        );

        if (!cancelado) {
          setIssuesSonar(Array.isArray(lista) ? lista : []);
        }
      } catch (error: unknown) {
        if (!cancelado) {
          setIssuesSonar([]);
          setErroIssues(
            error instanceof Error
              ? error.message
              : "Não foi possível carregar as issues do SonarQube."
          );
        }
      } finally {
        if (!cancelado) {
          setCarregandoIssues(false);
        }
      }
    }

    carregarIssues();

    return () => {
      cancelado = true;
    };
  }, [modalIssuesAberto, id]);

  const handleAtivarEdicao = async () => {
    if (!usuario) return;

    setFeedbackEdicao(null);
    setFormEdicao({
      nome: usuario.nomeUsuario ?? "",
      email: usuario.emailPessoal ?? "",
      cargoId: usuario.cargoId ? String(usuario.cargoId) : "",
      atuacaoId: usuario.atuacaoId ? String(usuario.atuacaoId) : "",
      dataAdmissao: paraInputDate(usuario.dataAdmissao),
    });
    setEditando(true);
    setIsEditarOpen(false);

    if (cargos.length === 0 || atuacoes.length === 0) {
      try {
        const [listaCargos, listaAtuacoes] = await Promise.all([
          cargoService.ListarCargo(),
          AtuacaoService.ListarAtuacao(),
        ]);

        setCargos(listaCargos);
        setAtuacoes(listaAtuacoes);
      } catch {
        setFeedbackEdicao({
          tipo: "erro",
          texto: "Não foi possível carregar os cargos e as atuações.",
        });
      }
    }
  };

  const handleSalvarEdicao = async () => {
    if (!usuario || salvandoEdicao) return;

    const nome = formEdicao.nome.trim();
    const email = formEdicao.email.trim();
    const cargoId = Number(formEdicao.cargoId);
    const atuacaoId = Number(formEdicao.atuacaoId);

    if (!nome || !email) {
      setFeedbackEdicao({
        tipo: "erro",
        texto: "Preencha o nome e o e-mail pessoal.",
      });
      return;
    }

    if (!cargoId || !atuacaoId) {
      setFeedbackEdicao({
        tipo: "erro",
        texto: "Selecione o cargo e a atuação.",
      });
      return;
    }

    setSalvandoEdicao(true);
    setFeedbackEdicao(null);

    const dataAdmissao = formEdicao.dataAdmissao
      ? `${formEdicao.dataAdmissao}T00:00:00`
      : null;

    try {
      await UsuarioService.AtualizarUsuario(String(id), {
        nomeUsuario: nome,
        emailPessoal: email,
        dataAdmissao,
        cargoId,
        atuacaoId,
      });

      const atualizado: Usuario = {
        ...usuario,
        nomeUsuario: nome,
        emailPessoal: email,
        cargoId,
        atuacaoId,
        dataAdmissao: dataAdmissao ?? "",
      };

      const cargoNome =
        cargos.find((item) => item.cargoId === cargoId)?.nomeCargo ??
        usuario.cargo;

      const atuacaoNome =
        atuacoes.find((item) => item.atuacaoId === atuacaoId)?.nomeAtuacao ??
        usuario.atuacao;

      const { perfil, infoGeral: dadosGerais } = usuarioParaInfo(
        atualizado,
        cargoNome,
        atuacaoNome
      );

      setUsuario(atualizado);
      setPerfilInfo(perfil);
      setInfoGeral(dadosGerais);
      setEditando(false);
      setIsEditarOpen(false);
      setFeedbackEdicao({
        tipo: "sucesso",
        texto: "Dados do funcionário atualizados com sucesso.",
      });
    } catch (error: unknown) {
      setFeedbackEdicao({
        tipo: "erro",
        texto:
          error instanceof Error
            ? error.message
            : "Não foi possível atualizar o funcionário.",
      });
    } finally {
      setSalvandoEdicao(false);
    }
  };

  const handleCancelarEdicao = () => {
    if (usuario) {
      const { perfil, infoGeral: dadosGerais } = usuarioParaInfo(
        usuario,
        infoGeral.cargo,
        infoGeral.especialidade
      );
      setPerfilInfo(perfil);
      setInfoGeral(dadosGerais);
    }
    setEditando(false);
    setIsEditarOpen(false);
    setFeedbackEdicao(null);
  };

  const notasExibidas = metricas
    ? {
      qualidade: normalizarNota(metricas.qualidadeSonar),
      quantidade: normalizarNota(metricas.notaQuantidade),
      velocidade: normalizarNota(metricas.notaVelocidade),
    }
    : null;

  const resumoIssues = useMemo(() => {
    const contar = (tipo: string) =>
      issuesSonar.filter((issue) => (issue.tipo ?? "").toUpperCase() === tipo)
        .length;

    return {
      bugs: contar("BUG"),
      vulnerabilidades: contar("VULNERABILITY"),
      codeSmells: contar("CODE_SMELL"),
      total: issuesSonar.length,
    };
  }, [issuesSonar]);

  const opcoesPeriodoDisponiveis = useMemo(
    () => [
      { value: "atual" as PeriodoKey, label: "Métricas atuais" },
      ...PERIODOS,
    ],
    []
  );


  const metricasDesempenho: MetricaDesempenho[] = notasExibidas
    ? [
      {
        nome: "Qualidade",
        valor: notasExibidas.qualidade,
        cor: "var(--roxo-claro1)",
      },
      {
        nome: "Quantidade",
        valor: notasExibidas.quantidade,
        cor: "var(--verde)",
      },
      {
        nome: "Velocidade",
        valor: notasExibidas.velocidade,
        cor: "var(--roxo-escuro2)",
      },
    ]
    : [];

  const periodoMetricas = formatarPeriodoMetricas(
    metricas?.periodoInicio,
    metricas?.periodoFim
  );

  const podeExibirFiltroPeriodo =
    periodoTemDados["90d"] || periodoTemDados["12m"];

  const periodoAtualLabel =
    periodoSelecionado === "atual"
      ? "Métricas atuais"
      : PERIODOS.find((periodo) => periodo.value === periodoSelecionado)
        ?.label ?? "Métricas atuais";

  const activeEditarCount = editando ? 1 : 0;

  // Conteúdo do modal "Informações da métrica" (espelho do ListarMetricaDto)
  const secoesInfoMetrica = useMemo(
    () => montarSecoesInfoMetrica(metricas),
    [metricas]
  );

  const jsonMetrica = useMemo(() => serializarMetrica(metricas), [metricas]);

  const avisoInfoPeriodo =
    periodoSelecionado === "atual"
      ? null
      : "Neste período histórico as três notas exibidas são médias dos registros da janela; os demais campos vêm do registro mais recente do período.";

  const camposPerfil = [
    {
      id: "email-github",
      rotulo: "Email do GitHub",
      valor: perfilInfo.emailGithub,
      icone: Mail,
    },
    {
      id: "nome-github",
      rotulo: "Nome do GitHub",
      valor: perfilInfo.nomeGithub,
      icone: Code2,
    },
    {
      id: "email",
      rotulo: "Email",
      valor: perfilInfo.email,
      icone: Mail,
    },
  ];

  const camposGerais = [
    {
      id: "cargo",
      rotulo: "Cargo",
      valor: infoGeral.cargo,
      icone: Briefcase,
    },
    {
      id: "especialidade",
      rotulo: "Especialidade",
      valor: infoGeral.especialidade,
      icone: Layers,
    },
    {
      id: "tempo-empresa",
      rotulo: "Tempo de Empresa",
      valor: infoGeral.tempoEmpresa,
      icone: Calendar,
    },
  ];

  const nomeExibicao = perfilInfo.nome || "Funcionário";

  return {
    AJUDA_METRICAS,
    carregando, erro, usuario, perfilInfo, infoGeral,
    editando, formEdicao, setFormEdicao, cargos, atuacoes, salvandoEdicao,
    feedbackEdicao, ehTechLead,
    modalIssuesAberto, setModalIssuesAberto, issuesSonar, carregandoIssues,
    erroIssues, resumoIssues,
    isAjudaMetricasOpen, setIsAjudaMetricasOpen, isEditarOpen, setIsEditarOpen,
    modalInfoAberto, setModalInfoAberto, isJsonInfoOpen, setIsJsonInfoOpen,
    secoesInfoMetrica, jsonMetrica, avisoInfoPeriodo,
    isPeriodoOpen, setIsPeriodoOpen,
    ajudaMetricasRef, editarRef, periodoRef,
    periodoSelecionado, setPeriodoSelecionado, periodoTemDados,
    metricas,
    carregandoMetricas, metricasDesempenho, periodoMetricas,
    podeExibirFiltroPeriodo, periodoAtualLabel, activeEditarCount,
    camposPerfil, camposGerais,
    handleAtivarEdicao, handleSalvarEdicao, handleCancelarEdicao,
    nomeExibicao,
    opcoesPeriodoDisponiveis
  };
}
