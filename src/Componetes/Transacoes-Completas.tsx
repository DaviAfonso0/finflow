import type { transacaoNorm } from "../Componetes/FormTransacao";

import SearchIcon from "@mui/icons-material/Search";

import * as utils from "../Utils/TrasacaoUtils";

import { useState, type SubmitEventHandler } from "react";


function TransacoesCompletas({
    transacao,
    tema
}: {
    transacao: transacaoNorm[],
    tema: string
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
            t.descricao
                .toLowerCase()
                .includes(buscaDescricao.toLowerCase());

        const correspondeCategoria =
            selectCategoria === "" ||
            t.categoria === selectCategoria;

        const correspondeTipo =
            selectTipo === "" ||
            (
                selectTipo === "receita"
                    ? t.receita === "Receita"
                    : t.despesa === "Despesa"
            );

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

        <div
            className={`
                ${tema}
                w-full
                max-w-full
                min-w-0
                overflow-x-hidden
                flex
                flex-col
                gap-y-5
                sm:gap-y-6
                pt-6
                sm:pt-10
                px-4
                sm:px-5
                font-bold
            `}
        >

            {/* Título */}

            <section className="w-full max-w-full min-w-0">

                <h2
                    className="
                        text-xl
                        sm:text-2xl
                        mb-2
                    "
                >
                    Transações
                </h2>

                <p className="text-texto-secundario text-sm sm:text-base">
                    {transacao.length} transações
                </p>

            </section>


            {/* Filtros */}

            <form
                className="
                    flex
                    flex-col
                    gap-3
                    w-full
                    max-w-full
                    min-w-0
                    sm:flex-row
                    sm:items-center
                    sm:gap-x-5
                "
                onSubmit={enviarForm}
            >

                {/* Busca */}

                <div
                    className="
                        relative
                        w-full
                        max-w-full
                        min-w-0
                        sm:flex-1
                    "
                >

                    <input
                        value={buscaDescricao}
                        onChange={(e) =>
                            setBuscaDescricao(e.target.value)
                        }
                        type="text"
                        placeholder="Buscar Descrição"
                        className="
                            border
                            border-borda-forte
                            rounded-lg
                            outline-none
                            px-3
                            py-3
                            focus:border-gray-400
                            transition
                            pl-10
                            text-[16px]
                            w-full
                            max-w-full
                            min-w-0
                        "
                    />

                    <SearchIcon
                        className="
                            absolute
                            text-texto-secundario
                            bottom-4
                            left-4
                        "
                    />

                </div>


                {/* Categoria */}

                <select
                    value={selectCategoria}
                    onChange={(e) =>
                        setSelectCategoria(e.target.value)
                    }
                    className="
                        border
                        border-borda-forte
                        bg-fundo-elevado
                        text-white
                        rounded-lg
                        p-3
                        text-[16px]
                        outline-none
                        focus:border-gray-400
                        transition
                        w-full
                        max-w-full
                        min-w-0
                        sm:w-auto
                        sm:text-sm
                    "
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


                {/* Tipo */}

                <select
                    value={selectTipo}
                    onChange={(e) =>
                        setSelectTipo(e.target.value)
                    }
                    className="
                        border
                        border-borda-forte
                        bg-fundo-elevado
                        text-white
                        rounded-lg
                        p-3
                        text-[16px]
                        outline-none
                        focus:border-gray-400
                        transition
                        w-full
                        max-w-full
                        min-w-0
                        sm:w-auto
                        sm:text-sm
                    "
                >

                    <option value="">Tipo</option>
                    <option value="receita">Receita</option>
                    <option value="despesa">Despesa</option>

                </select>

            </form>


            {/* Botão limpar */}

            <button
                type="button"
                className="
                    cursor-pointer
                    border
                    border-borda-forte
                    w-full
                    sm:w-50
                    p-2
                    rounded-lg
                    transition-all
                    duration-300
                    ease-in-out
                    hover:border-texto-fraco
                "
                onClick={() => limparFiltros()}
            >
                Limpar Filtros
            </button>


            {/* Erro */}

            {erro && (
                <p className="text-sm wrap-break-word">
                    {erro}
                </p>
            )}


            {/* Conteúdo */}

            <section
                className="
                    w-full
                    max-w-full
                    min-w-0
                "
            >

                {transacao.length === 0 ? (

                    <h2
                        className="
                            text-white
                            text-base
                            sm:text-xl
                            wrap-break-word
                        "
                    >
                        Faça uma transação para desbloquear esse conteúdo.
                    </h2>

                ) : (

                    /*
                     * IMPORTANTE:
                     *
                     * O scroll horizontal fica SOMENTE aqui.
                     * A página inteira não deve precisar rolar
                     * horizontalmente por causa da tabela.
                     */

                    <div
                        className="
                            block
                            w-full
                            max-w-full
                            min-w-0
                            overflow-x-auto
                            overflow-y-hidden
                            overscroll-x-contain
                            rounded-lg
                        "
                    >

                        <table
                            className="
                                w-full
                                min-w-200
                                border-separate
                                border-spacing-y-2
                            "
                        >

                            <thead>

                                <tr className="border-b border-borda-forte">

                                    <th className="text-left py-3 px-4 whitespace-nowrap">
                                        Descrição
                                    </th>

                                    <th className="text-left py-3 px-4 whitespace-nowrap">
                                        Categoria
                                    </th>

                                    <th className="text-left py-3 px-4 whitespace-nowrap">
                                        Data
                                    </th>

                                    <th className="text-left py-3 px-4 whitespace-nowrap">
                                        Tipo
                                    </th>

                                    <th className="text-left py-3 px-4 whitespace-nowrap">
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
                                            className={`
                                                transition-all
                                                duration-300
                                                ease-in-out
                                                border-b
                                                border-borda-forte

                                                ${
                                                    t.receita === "Receita"
                                                        ? "lg:hover:bg-[#10350E]"
                                                        : "lg:hover:bg-[#3C0E0E]"
                                                }
                                            `}
                                        >

                                            {/* Descrição */}

                                            <td className="py-3 px-4 rounded-l-lg whitespace-nowrap">

                                                {
                                                    t.descricao.charAt(0).toUpperCase() +
                                                    t.descricao
                                                        .slice(1)
                                                        .toLowerCase()
                                                }

                                            </td>


                                            {/* Categoria */}

                                            <td className="py-3 px-4 text-texto-secundario whitespace-nowrap">

                                                {
                                                    t.categoria.charAt(0).toUpperCase() +
                                                    t.categoria
                                                        .slice(1)
                                                        .toLowerCase()
                                                }

                                            </td>


                                            {/* Data */}

                                            <td className="py-3 px-4 text-texto-secundario whitespace-nowrap">

                                                {t.data.split("-")[2]}{" "}

                                                {utils.mesesDoAno(
                                                    Number(
                                                        t.data.split("-")[1]
                                                    )
                                                )}

                                            </td>


                                            {/* Tipo */}

                                            <td className="px-4 whitespace-nowrap">

                                                <span
                                                    className={`
                                                        font-bold
                                                        inline-block
                                                        rounded-md
                                                        px-3
                                                        py-1
                                                        text-sm

                                                        ${
                                                            t.categoria === "salario"
                                                                ? "bg-[#0C520F] text-[#86e5a9]"
                                                                : "bg-[#FB2C36] text-[#0a0202]"
                                                        }
                                                    `}
                                                >

                                                    {
                                                        t.receita === "Receita"
                                                            ? "Receita"
                                                            : "Despesa"
                                                    }

                                                </span>

                                            </td>


                                            {/* Valor */}

                                            <td
                                                className={`
                                                    py-3
                                                    px-4
                                                    rounded-r-lg
                                                    whitespace-nowrap

                                                    ${
                                                        t.categoria === "salario"
                                                            ? "text-[#0C520F]"
                                                            : "text-[#FB2C36]"
                                                    }
                                                `}
                                            >

                                                <div className="flex whitespace-nowrap">

                                                    <p>

                                                        {
                                                            t.categoria === "salario"
                                                                ? "+"
                                                                : "-"
                                                        }

                                                    </p>

                                                    <p>

                                                        {
                                                            t.valor.toLocaleString(
                                                                "pt-BR",
                                                                {
                                                                    style: "currency",
                                                                    currency: "BRL"
                                                                }
                                                            )
                                                        }

                                                    </p>

                                                </div>

                                            </td>

                                        </tr>

                                    ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </div>

    );

}


export default TransacoesCompletas;