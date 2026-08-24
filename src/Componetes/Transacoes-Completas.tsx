import type { transacaoNorm } from "../Componetes/FormTransacao";

import SearchIcon from "@mui/icons-material/Search";

import * as utils from "../Utils/TrasacaoUtils";

import { useState, type SubmitEventHandler } from "react";

function TransacoesCompletas({
    transacao,
    tema
}: {
    transacao: transacaoNorm[],
    tema:string
}) {
    const [buscaDescricao, setBuscaDescricao] = useState("");
    const [erro, setErro] = useState("");
    const [selectCategoria, setSelectCategoria] = useState("");
    const [selectTipo, setSelectTipo] = useState("");

    const buscaFormatada = buscaDescricao.trim().toLowerCase();

    const enviarForm: SubmitEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();

        setErro("");

        if (!buscaFormatada) {
            setErro("Digite alguma categoria antes de buscar!");
            return;
        }
    };

    const transacaoFiltrada = transacao.filter((t) => {
        const correspondeDescricao =
            buscaDescricao === "" ||
            t.descricao.toLowerCase().includes(buscaDescricao.toLowerCase());

        const correspondeCategoria =
            selectCategoria === "" ||
            t.categoria === selectCategoria;

        const correspondeTipo =
            selectTipo === "" ||
            (selectTipo === "receita"
                ? t.receita === "Receita"
                : t.despesa === "Despesa");

        return (
            correspondeDescricao &&
            correspondeCategoria &&
            correspondeTipo
        );
    });

    function limparFiltros() {
        setErro("");
        setBuscaDescricao("");
        setSelectCategoria("");
        setSelectTipo("");
    }

    return (
        <div className={`${tema} flex flex-col gap-y-6 pt-10 font-bold pl-5`}>
            <section>
                <h2 className="text-2xl  mb-2">
                    Transações
                </h2>

                <p className="text-texto-secundario">
                    {transacao.length} transações
                </p>
            </section>

            <form
                className="flex gap-x-5 pr-10"
                onSubmit={enviarForm}
            >
                <div className="relative flex-1">
                    <input
                        value={buscaDescricao}
                        onChange={(e) =>
                            setBuscaDescricao(e.target.value)
                        }
                        type="text"
                        placeholder="Buscar Descrição"
                        className="border border-borda-forte rounded-lg outline-none px-3 py-3 focus:border-gray-400 transition pl-10 text-[16px] w-full"
                    />

                    <SearchIcon className="absolute text-texto-secundario bottom-4 left-4" />
                </div>

                <select
                    value={selectCategoria}
                    onChange={(e) =>
                        setSelectCategoria(e.target.value)
                    }
                    className="border border-borda-forte bg-fundo-elevado text-white rounded-lg p-2.5 text-sm outline-none focus:border-gray-400 transition"
                >
                    <option value="">Categoria</option>
                    <option value="salario">Salário</option>
                    <option value="alimentacao">Alimentação</option>
                    <option value="transporte">Transporte</option>
                    <option value="moradia">Moradia</option>
                    <option value="saude">Saúde</option>
                    <option value="academia">Academia</option>
                    <option value="lazer">Lazer</option>
                    <option value="assinaturas">Assinaturas</option>
                    <option value="outros">Outros</option>
                </select>

                <select
                    value={selectTipo}
                    onChange={(e) =>
                        setSelectTipo(e.target.value)
                    }
                    className="border border-borda-forte bg-fundo-elevado text-white rounded-lg p-2.5 text-sm outline-none focus:border-gray-400 transition"
                >
                    <option value="">Tipo</option>
                    <option value="receita">Receita</option>
                    <option value="despesa">Despesa</option>
                </select>
            </form>

            <button
                type="button"
                className="cursor-pointer border border-borda-forte w-50 p-2 rounded-lg transition-all duration-300 ease-in-out hover:border-texto-fraco"
                onClick={() => limparFiltros()}
            >
                Limpar Filtros
            </button>

            {erro && <p>{erro}</p>}

            <section>
                {transacao.length === 0 ? (
                    <h2 className="text-white text-xl">
                        Faça uma transação para desbloquear esse conteúdo.
                    </h2>
                ) : (
                    <section>
                        <table className="w-full max-w-250 border-separate border-spacing-y-2">
                            <thead>
                                <tr className="border-b border-borda-forte">
                                    <th className="text-left py-3 px-4">
                                        Descrição
                                    </th>

                                    <th className="text-left py-3 px-4">
                                        Categoria
                                    </th>

                                    <th className="text-left py-3 px-4">
                                        Data
                                    </th>

                                    <th className="text-left py-3 px-4">
                                        Tipo
                                    </th>

                                    <th className="text-left py-3 px-4">
                                        Valor
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {[...transacaoFiltrada]
                                    .reverse()
                                    .map((t) => (
                                        <tr
                                            key={t.id}
                                            className={`transition-all duration-300 ease-in-out border-b border-borda-forte ${
                                                t.receita === "Receita"
                                                    ? "lg:hover:bg-[#10350E]"
                                                    : "lg:hover:bg-[#3C0E0E]"
                                            }`}
                                        >
                                            <td className="py-3 px-4 rounded-l-lg">
                                                {t.descricao.charAt(0).toUpperCase() +
                                                    t.descricao
                                                        .slice(1)
                                                        .toLowerCase()}
                                            </td>

                                            <td className="py-3 px-4 text-texto-secundario">
                                                {t.categoria.charAt(0).toUpperCase() +
                                                    t.categoria
                                                        .slice(1)
                                                        .toLowerCase()}
                                            </td>

                                            <td className="py-3 px-4 text-texto-secundario">
                                                {t.data.split("-")[2]}{" "}
                                                {utils.mesesDoAno(
                                                    Number(t.data.split("-")[1])
                                                )}
                                            </td>

                                            <td className="px-4">
                                                <span
                                                    className={`font-bold inline-block rounded-md px-3 py-1 text-sm ${
                                                        t.categoria === "salario"
                                                            ? "bg-[#0C520F] text-[#86e5a9]"
                                                            : "bg-[#FB2C36] text-[#0a0202]"
                                                    }`}
                                                >
                                                    {t.receita === "Receita"
                                                        ? "Receita"
                                                        : "Despesa"}
                                                </span>
                                            </td>

                                            <td
                                                className={`py-3 px-4 rounded-r-lg ${
                                                    t.categoria === "salario"
                                                        ? "text-[#0C520F]"
                                                        : "text-[#FB2C36]"
                                                }`}
                                            >
                                                <div className="flex">
                                                    <p>
                                                        {t.categoria === "salario"
                                                            ? "+"
                                                            : "-"}
                                                    </p>

                                                    <p>
                                                        {t.valor.toLocaleString(
                                                            "pt-BR",
                                                            {
                                                                style: "currency",
                                                                currency: "BRL",
                                                            }
                                                        )}
                                                    </p>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
                    </section>
                )}
            </section>
        </div>
    );
}

export default TransacoesCompletas;