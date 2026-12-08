"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { IssuesNumero, IssueSonar } from "@/src/@types/projetoTypes/sonarqube";
import { PieDataItem } from "@/src/components/ui/(graficos)/pie/CustomPieChart";
import { usuarioEhTechLead } from "@/src/utils/auth";
import { projetoService } from "@/src/services/projetoService/projetoService";
import { sonarQubeFrontService } from "@/src/services/projetoService/sonarQubeService";
import { Projeto } from "@/src/@types/projetoTypes/projeto";

const CORES_GRAFICO = [
  "#390c88",
  "#710ec8",
  "#f9ee72",
  "#1cda88",
  "#9660e0",
  "#f2381f",
];

function hashTexto(texto: string): number {
  let hash = 0;
  for (let i = 0; i < texto.length; i += 1) {
    hash = (hash * 31 + texto.charCodeAt(i)) >>> 0;
  }
  return hash;
}

// Percentuais estáveis por projeto: a mesma semente sempre gera a mesma divisão
function gerarPercentuais(sementes: string[], total = 100): number[] {
  if (sementes.length === 0) return [];

  const pesos = sementes.map((semente) => (hashTexto(semente) % 1000) + 1);
  const somaPesos = pesos.reduce((acc, peso) => acc + peso, 0);
  const brutos = pesos.map((peso) => (peso / somaPesos) * total);
  const percentuais = brutos.map((valor) => Math.floor(valor));

  let restante = total - percentuais.reduce((acc, valor) => acc + valor, 0);
  const maioresResiduos = brutos
    .map((valor, index) => ({ index, residuo: valor - Math.floor(valor) }))
    .sort((a, b) => b.residuo - a.residuo);

  for (let i = 0; i < restante; i += 1) {
    percentuais[maioresResiduos[i % maioresResiduos.length].index] += 1;
  }

  return percentuais;
}

export function useDetalhesProjeto() {

  const params = useParams<{ id?: string }>();
  const projectId = params?.id;

  const [projeto, setProjeto] = useState<Projeto | null>(null);

  const [issues, setIssues] = useState<IssueSonar[]>([]);
  const [loadingIssues, setLoadingIssues] = useState(false);
  const [errorIssues, setErrorIssues] = useState<string | null>(null);
  const [issuesNumero, setIssuesNumero] = useState<IssuesNumero | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalDocAberto, setModalDocAberto] = useState(false);
  const [modalIssuesAberto, setModalIssuesAberto] = useState(false);
  const [ehTechLead, setEhTechLead] = useState(false);

  useEffect(() => {
    setEhTechLead(usuarioEhTechLead());
  }, []);

  const carregarProjeto = useCallback(async () => {
    if (!projectId) {
      setError("ID do projeto não informado.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const dadosProjeto = await projetoService.obterProjetoPorId(projectId);
      if (dadosProjeto === null) {
        setError("Projeto não encontrado.");
        setProjeto(null);
      } else {
        setProjeto(dadosProjeto);
      }
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          "Não foi possível carregar os detalhes do projeto."
      );
    } finally {
      setLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    carregarProjeto();
  }, [carregarProjeto]);

  const carregarIssues = useCallback(async () => {
    if (!projectId) return;

    try {
      setLoadingIssues(true);
      setErrorIssues(null);

      const lista = await sonarQubeFrontService.listarIssuesProjeto(projectId);
      const quantidadeIssues = await sonarQubeFrontService.listarNumeroIssuesProjeto(projectId);
      
      setIssuesNumero(quantidadeIssues);
      setIssues(Array.isArray(lista) ? lista : []);
    } catch (err: any) {
      setErrorIssues(
        err?.response?.data?.message ||
        err?.message ||
        "Não foi possível carregar as issues do SonarQube."
      );
      setIssues([]);
    } finally {
      setLoadingIssues(false);
    }
  }, [projectId]);

  useEffect(() => {
    if (modalIssuesAberto && projectId) {
      carregarIssues();
    }
  }, [modalIssuesAberto, projectId, carregarIssues]);

  useEffect(() => {
    if (!modalDocAberto && !modalIssuesAberto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalDocAberto(false);
        setModalIssuesAberto(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalDocAberto, modalIssuesAberto]);

  const pieData: PieDataItem[] = useMemo(() => {
    const tecnologias = projeto?.tecnologias ?? [];

    if (!projeto || tecnologias.length === 0) {
      return [];
    }

    const percentuais = gerarPercentuais(
      tecnologias.map((tec) => `${projeto.projetoId}-${tec.tecnologiaId}`)
    );

    return tecnologias.map((tec, index) => ({
      id: tec.tecnologiaId,
      value: percentuais[index] ?? 0,
      label: tec.nomeTecnologia,
      color: CORES_GRAFICO[index % CORES_GRAFICO.length],
    }));
  }, [projeto]);

  const periodoTexto = projeto?.dataCriacao && projeto?.prazo
    ? `${projeto.dataCriacao} - ${projeto.prazo}`
    : projeto?.dataCriacao || projeto?.prazo || "N/A";

  return {
    projeto, issues, loadingIssues, errorIssues, issuesNumero,
    loading, error, modalDocAberto, setModalDocAberto,
    modalIssuesAberto, setModalIssuesAberto, ehTechLead,
    pieData, periodoTexto, carregarProjeto,
  };
}
