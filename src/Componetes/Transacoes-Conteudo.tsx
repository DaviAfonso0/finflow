import type { transacaoNorm } from "../Componetes/FormTransacao";

function TransacaoValoresFalse() {
    return (
        <div className="flex flex-col items-center">
            <p className="text-[#0F710F] text-lg">0</p>
            <p className="text-[#0F710F] text-lg">+0%</p>
        </div>
    )
}

function TransacaoValoresTrue({ valor, cor = "text-[#0F710F]," }: { valor: number, cor?: string }) {
    const valorFormatado = valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    return (
        <div className={cor}>
            <p className="text-2xl font-bold font-numero">{valorFormatado}</p>
        </div>
    )
}

function TransacoesConteudo({ transacao,tema }: { transacao: transacaoNorm[],tema:string }) {
    const receitasTrue = transacao.filter((t) => t.receita === "Receita");
    const despesasTrue = transacao.filter((t) => t.despesa === "Despesa");
    const receitasSaldo = receitasTrue.reduce((total, saldo) => Number(total) + Number(saldo.valor), 0)
    const despesasSaldo = despesasTrue.reduce((total, saldo) => Number(total) + Number(saldo.valor), 0)
    const saldo = receitasSaldo - despesasSaldo

    return (
        <div className={`${tema} flex gap-x-10 justify-between pt-10 pr-20 pl-5`}>
            <div>
                <h3 className={`${tema === "dark" ? "text-texto-secundario" : "text-black"}  text-xl font-bold mb-1`}>Saldo</h3>
                {transacao.length === 0 ? 
                    <TransacaoValoresFalse/>
                    :
                    <TransacaoValoresTrue cor={saldo >= 0 ? "text-[#0F710F]" : "text-red-600"} valor={saldo}/>
                }
            </div>
            <div>
                <h3 className={`${tema === "dark" ? "text-texto-secundario" : "text-black"}  text-xl font-bold mb-1`}>Receita</h3>
                {transacao.length === 0 ? 
                    <TransacaoValoresFalse/>
                    :
                    <TransacaoValoresTrue valor={receitasSaldo}/>
                }
            </div>
            <div>
                <h3 className={`${tema === "dark" ? "text-texto-secundario" : "text-black"}  text-xl font-bold mb-1`}>Despesas</h3>
                {transacao.length === 0 ? 
                    <TransacaoValoresFalse/>
                    :
                    <TransacaoValoresTrue cor="text-red-500" valor={despesasSaldo}/>
                }
            </div>
        </div>
    )
}

export default TransacoesConteudo;