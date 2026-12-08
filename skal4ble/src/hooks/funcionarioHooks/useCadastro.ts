import { useEffect, useMemo, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { CriarFuncionario } from "@/src/@types/usuarioTypes/usuario";
import { cargo } from "@/src/@types/usuarioTypes/cargo";
import { atuacao } from "@/src/@types/usuarioTypes/atuacao";
import { atuacaoService } from "@/src/services/usuarioService/atuacaoService";
import { cargoService } from "@/src/services/usuarioService/cargoService";
import { UsuarioService } from "@/src/services/usuarioService/UsuarioService";

export function useCadastroFuncionarios() {
  const router = useRouter();

  const [nomePreview, setNomePreview] = useState("");
  const [dataAdmissao, setDataAdmissao] = useState("");
  const [atuacaoSelecionada, setAtuacaoSelecionada] = useState("");
  const [cargoSelecionado, setCargoSelecionado] = useState("");
  const [aptoSelecionado, setAptoSelecionado] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [cargos, setCargos] = useState<cargo[]>([]);
  const [atuacoes, setAtuacoes] = useState<atuacao[]>([]);

  useEffect(() => {
    let ativo = true;

    async function carregarDados() {
      try {
        const [listaCargo, listaAtuacao] = await Promise.all([
          cargoService.ListarCargo(),
          atuacaoService.ListarAtuacao(),
        ]);

        if (!ativo) return;

        setCargos(listaCargo);
        setAtuacoes(listaAtuacao);
      } catch (error) {
        console.error("Erro ao carregar cargos e atuações:", error);
        alert("Não foi possível carregar os cargos e as atuações.");
      }
    }

    carregarDados();

    return () => {
      ativo = false;
    };
  }, []);

  const opcoesAtuacao = useMemo(
    () =>
      atuacoes.map((item) => ({
        value: String(item.atuacaoId),
        label: item.nomeAtuacao,
      })),
    [atuacoes]
  );

  const opcoesCargo = useMemo(
    () =>
      cargos.map((item) => ({
        value: String(item.cargoId),
        label: item.nomeCargo,
      })),
    [cargos]
  );

  const opcoesApto = useMemo(
    () => [
      { value: "sim", label: "Sim" },
      { value: "nao", label: "Não" },
    ],
    []
  );

  const voltar = useCallback(() => {
    router.back();
  }, [router]);

  const salvarUsuario = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      if (isLoading) return;

      const form = event.currentTarget;

      try {
        setIsLoading(true);

        const formData = new FormData(form);

        const cargoId = Number(formData.get("cargo"));
        const atuacaoId = Number(formData.get("atuacao"));
        const dataAdmissaoForm = String(formData.get("dataAdmissao") ?? "");
        const aptoAEnsinar = String(formData.get("aptoAEnsinar") ?? "");

        if (!Number.isInteger(cargoId) || cargoId <= 0) {
          alert("Selecione um cargo válido.");
          return;
        }

        if (!Number.isInteger(atuacaoId) || atuacaoId <= 0) {
          alert("Selecione uma atuação válida.");
          return;
        }

        if (!dataAdmissaoForm) {
          alert("Informe a data de admissão.");
          return;
        }

        if (!["sim", "nao"].includes(aptoAEnsinar)) {
          alert("Informe se o funcionário está apto a ensinar.");
          return;
        }

        const nomeUsuario = String(formData.get("nome") ?? "").trim();
        const emailPessoal = String(formData.get("emailPessoal") ?? "").trim();
        const nomeGit = String(formData.get("githubUser") ?? "").trim();
        const emailsGit = String(formData.get("githubEmail") ?? "").trim();

        if (!nomeUsuario || !emailPessoal || !nomeGit || !emailsGit) {
          alert("Preencha todos os campos obrigatórios.");
          return;
        }

        const dados: CriarFuncionario = {
          nomeUsuario,
          emailPessoal,
          nomeGit,
          emailsGit,
          dataAdmissao: `${dataAdmissaoForm}T00:00:00`,
          cargoId,
          atuacaoId,
          aptoAEnsinar,
        };

        await UsuarioService.CadastrarUsuario(dados);

        alert("Funcionário cadastrado com sucesso!");

        form.reset();
        setDataAdmissao("");
        setNomePreview("");
        setAtuacaoSelecionada("");
        setCargoSelecionado("");
        setAptoSelecionado("");
      } catch (error) {
        console.error("Erro ao cadastrar funcionário:", error);
        alert(
          "Não foi possível cadastrar o funcionário. Verifique os dados e tente novamente."
        );
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading]
  );

  return {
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
  };
}