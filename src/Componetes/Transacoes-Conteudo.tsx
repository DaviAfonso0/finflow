import type { transacaoNorm } from "../Componetes/FormTransacao";

function TransacaoValoresFalse() {
    return (
        <div className="flex flex-col items-center">
            <p className="text-[#0F710F] text-lg">0</p>
            <p className="text-[#0F710F] text-lg">+0%</p>
        </div>
    );
}

function TransacaoValoresTrue({
    valor,
    cor = "text-[#0F710F]",
}: {
    valor: number;
    cor?: string;
}) {
    const valorFormatado = valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
    });

    return (
        <div className={cor}>
            <p className="text-lg sm:text-2xl font-bold font-numero">
                {valorFormatado}
            </p>
        </div>
    );
}

function TransacoesConteudo({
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

    const saldo = receitasSaldo - despesasSaldo;

    return (
        <div
            className={`
                ${tema}
                w-full
                flex
                flex-wrap
                items-start
                gap-x-6
                gap-y-6
                px-4
                pt-8
                sm:gap-x-10
                sm:px-6
                sm:pt-10
                lg:pr-20
            `}
        >
            {/* SALDO */}
            <div className="flex-1 min-w-27.5">
                <h3
                    className={`
                        ${tema === "dark"
                            ? "text-texto-secundario"
                            : "text-black"
                        }
                        text-base
                        sm:text-xl
                        font-bold
                        mb-1
                    `}
                >
                    Saldo
                </h3>

                {transacao.length === 0 ? (
                    <TransacaoValoresFalse />
                ) : (
                    <TransacaoValoresTrue
                        cor={
                            saldo >= 0
                                ? "text-[#0F710F]"
                                : "text-red-600"
                        }
                        valor={saldo}
                    />
                )}
            </div>

            {/* RECEITA */}
            <div className="flex-1 min-w-27.5">
                <h3
                    className={`
                        ${tema === "dark"
                            ? "text-texto-secundario"
                            : "text-black"
                        }
                        text-base
                        sm:text-xl
                        font-bold
                        mb-1
                    `}
                >
                    Receita
                </h3>

                {transacao.length === 0 ? (
                    <TransacaoValoresFalse />
                ) : (
                    <TransacaoValoresTrue
                        valor={receitasSaldo}
                    />
                )}
            </div>

            {/* DESPESAS */}
            <div className="flex-1 min-w-27.5">
                <h3
                    className={`
                        ${tema === "dark"
                            ? "text-texto-secundario"
                            : "text-black"
                        }
                        text-base
                        sm:text-xl
                        font-bold
                        mb-1
                    `}
                >
                    Despesas
                </h3>

                {transacao.length === 0 ? (
                    <TransacaoValoresFalse />
                ) : (
                    <TransacaoValoresTrue
                        cor="text-red-500"
                        valor={despesasSaldo}
                    />
                )}
            </div>
        </div>
    );
}

export default TransacoesConteudo;