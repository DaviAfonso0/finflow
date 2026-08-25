import type { transacaoNorm } from "../Componetes/FormTransacao";

import { Bar } from "react-chartjs-2";

import { Pie } from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

function Graficos({
    transacao,
    tema,
}: {
    transacao: transacaoNorm[];
    tema: string;
}) {
    const receitasTrue = transacao.filter(
        (t) => t.receita === "Receita"
    );

    const despesasTrue = transacao.filter(
        (t) => t.despesa === "Despesa"
    );

    const receitasSaldo = receitasTrue.reduce(
        (total, saldo) => Number(total) + Number(saldo.valor),
        0
    );

    const despesasSaldo = despesasTrue.reduce(
        (total, saldo) => Number(total) + Number(saldo.valor),
        0
    );

    const transporte = despesasTrue.filter(
        (t) => t.categoria === "transporte"
    );

    const transporteSomado = transporte.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const alimentacao = despesasTrue.filter(
        (t) => t.categoria === "alimentacao"
    );

    const alimentacaoSomado = alimentacao.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const moradia = despesasTrue.filter(
        (t) => t.categoria === "moradia"
    );

    const moradiaSomado = moradia.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const saude = despesasTrue.filter(
        (t) => t.categoria === "saude"
    );

    const saudeSomado = saude.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const academia = despesasTrue.filter(
        (t) => t.categoria === "academia"
    );

    const academiaSomado = academia.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const lazer = despesasTrue.filter(
        (t) => t.categoria === "lazer"
    );

    const lazerSomado = lazer.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const assinaturas = despesasTrue.filter(
        (t) => t.categoria === "assinaturas"
    );

    const assinaturasSomado = assinaturas.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const outros = despesasTrue.filter(
        (t) => t.categoria === "outros"
    );

    const outrosSomado = outros.reduce(
        (total, quantidade) =>
            Number(total) + Number(quantidade.valor),
        0
    );

    const dadosReceitaDespesa = {
        labels: ["Receitas", "Despesas"],

        datasets: [
            {
                data: [receitasSaldo, despesasSaldo],
                backgroundColor: ["#86EFAC", "#FCA5A5"],
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false,
            },
        },

        scales: {
            y: {
                ticks: {
                    callback: (valor: number | string) =>
                        `R$ ${valor}`,
                },
            },
        },
    };

    const optionsPie = {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                position: "right" as const,

                labels: {
                    boxWidth: 15,
                    padding: 12,
                },
            },
        },
    };

    const dadosDespesasCategoria = {
        labels: [
            "Alimentação",
            "Transporte",
            "Moradia",
            "Saúde",
            "Academia",
            "Lazer",
            "Assinaturas",
            "Outros",
        ],

        datasets: [
            {
                data: [
                    alimentacaoSomado,
                    transporteSomado,
                    moradiaSomado,
                    saudeSomado,
                    academiaSomado,
                    lazerSomado,
                    assinaturasSomado,
                    outrosSomado,
                ],

                backgroundColor: [
                    "#10B981",
                    "#3B82F6",
                    "#8B5CF6",
                    "#F59E0B",
                    "#EC4899",
                    "#06B6D4",
                    "#6366F1",
                    "#64748B",
                ],
            },
        ],
    };

    return (
        <div
            className={`
                ${tema}
                ${
                    tema === "dark"
                        ? "text-texto-secundario"
                        : "text-black"
                }
                w-full
                pt-8
                px-4
                sm:px-6
                overflow-hidden
            `}
        >
            {transacao.length === 0 && (
                <h2 className="text-lg sm:text-xl">
                    Faça uma transação para desbloquear esse conteúdo.
                </h2>
            )}

            {transacao.length > 0 && (
                <div
                    className="
                        w-full
                        flex
                        flex-col
                        items-center
                        gap-10
                        lg:flex-row
                        lg:items-start
                        lg:gap-16
                    "
                >
                    {/* RECEITAS X DESPESAS */}

                    <div
                        className="
                            w-full
                            max-w-2xl
                            min-w-0
                        "
                    >
                        <h2 className="mb-4 text-lg max-[522px]:text-center font-medium">
                            Receitas x Despesas
                        </h2>

                        <div
                            className="
                                relative
                                w-full
                                max-w-100
                                h-70
                                mx-auto
                                min-[523px]:mx-0
                            "
                        >
                            <Bar
                                data={dadosReceitaDespesa}
                                options={options}
                            />
                        </div>
                    </div>

                    {/* DESPESAS POR CATEGORIA */}

                    <div
                        className="
                            w-full
                            max-w-2xl
                            min-w-0
                        "
                    >
                        <h2 className="mb-4 text-lg max-[522px]:text-center font-medium">
                            Despesas por Categoria
                        </h2>

                        <div
                            className="
                                relative
                                w-full
                                max-w-85
                                h-70
                                mx-auto
                                min-[523px]:mx-0
                            "
                        >
                            <Pie
                                data={dadosDespesasCategoria}
                                options={optionsPie}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Graficos;