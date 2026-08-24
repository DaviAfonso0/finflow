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



function Graficos({transacao,tema} : {transacao:transacaoNorm[],tema:string}){
    const receitasTrue = transacao.filter((t) => t.receita === "Receita");
    const despesasTrue = transacao.filter((t) => t.despesa === "Despesa");
    const receitasSaldo = receitasTrue.reduce((total, saldo) => Number(total) + Number(saldo.valor), 0)
    const despesasSaldo = despesasTrue.reduce((total, saldo) => Number(total) + Number(saldo.valor), 0)

    const transporte = despesasTrue.filter((t) => t.categoria === "transporte");

    const transporteSomado = transporte.reduce(
        (total, quantidade) => Number(total) + Number(quantidade.valor),
        0
    );
    const alimentacao = despesasTrue.filter((t) => t.categoria === "alimentacao");

    const alimentacaoSomado = alimentacao.reduce((total,quantidade) => Number(total) + Number(quantidade.valor),0)

    const moradia = despesasTrue.filter((t) => t.categoria === "moradia");

    const moradiaSomado = moradia.reduce(
        (total, quantidade) => Number(total) + Number(quantidade.valor),
        0
    );

    const saude = despesasTrue.filter((t) => t.categoria === "saude");

    const saudeSomado = saude.reduce(
        (total, quantidade) => Number(total) + Number(quantidade.valor),
        0
    );

    const academia = despesasTrue.filter((t) => t.categoria === "academia");

    const academiaSomado = academia.reduce(
        (total, quantidade) => Number(total) + Number(quantidade.valor),
        0
    );

    const lazer = despesasTrue.filter((t) => t.categoria === "lazer");

    const lazerSomado = lazer.reduce(
        (total, quantidade) => Number(total) + Number(quantidade.valor),
        0
    );

    const assinaturas = despesasTrue.filter((t) => t.categoria === "assinaturas");

    const assinaturasSomado = assinaturas.reduce(
        (total, quantidade) => Number(total) + Number(quantidade.valor),
        0
    );

    const outros = despesasTrue.filter((t) => t.categoria === "outros");

    const outrosSomado = outros.reduce(
        (total, quantidade) => Number(total) + Number(quantidade.valor),
        0
    );
    const dadosReceitaDespesa = {
        labels: ["Receitas", "Despesas"],
        datasets: [
            {
                data:[receitasSaldo,despesasSaldo],
                backgroundColor: ["#86EFAC","#FCA5A5"]
            }
        ]
    }
    const options = {
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                    ticks: {
                        callback: (valor:number | string) => `R$ ${valor}`
                    }
            }
        }
        
    };

    const optionsPie = {
        plugins: {
            legend:{
                position: "right" as const
            }
        }
    }

    const dadosDespesasCategoria = {
        labels:["Alimentação","Transporte","Moradia","Saúde","Academia","Lazer","Assinaturas","Outros"],
        datasets:[
            {
                data:[
                    alimentacaoSomado,
                    transporteSomado,
                    moradiaSomado,
                    saudeSomado,
                    academiaSomado,
                    lazerSomado,
                    assinaturasSomado,
                    outrosSomado
                ],
                backgroundColor: [
                    "#10B981", // Alimentação
                    "#3B82F6", // Transporte
                    "#8B5CF6", // Moradia
                    "#F59E0B", // Saúde
                    "#EC4899", // Academia
                    "#06B6D4", // Lazer
                    "#6366F1", // Assinaturas
                    "#64748B"  // Outros
                ] 
                
            }
        ]
    }
    
    return(
        <div className={`${tema} ${tema === "dark" ? "text-texto-secundario" : "text-black"} pt-8 text-xl px-4`}>
            {transacao.length === 0 &&(
                <h2>Faça uma transação para desbloquear esse conteúdo.</h2>
            )}
            {transacao.length > 0 &&(
                <div className="flex gap-20 items-center">
                    <div className="w-full max-w-lg h-80">
                        <h2 className="mb-4 text-lg font-medium">Receitas x Despesas</h2>
                        <Bar data={dadosReceitaDespesa} options={options}/>
                    </div>
                    <div className="w-1/2 h-80 ">
                        <h2 className="text-lg font-medium">Despesas por Categoria</h2>
                        <Pie data={dadosDespesasCategoria} options={optionsPie}/>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Graficos;