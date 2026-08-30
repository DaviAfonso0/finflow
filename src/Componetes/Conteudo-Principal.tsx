import AddIcon from '@mui/icons-material/Add';
import TodayIcon from '@mui/icons-material/Today';

import { useState } from 'react';

import FormTransacao from './FormTransacao';

import type { transacaoNorm } from "../Componetes/FormTransacao";
import type { Dispatch, SetStateAction } from "react";

import TransacoesConteudo from './Transacoes-Conteudo';
import Graficos from './Graficos';
import TransacoesRecentes from './Transacoes-Recenters';

function ConteudoPrincipal({
    nome,
    transacao,
    setTransacao,
    tema
}: {
    nome: string,
    transacao: transacaoNorm[],
    setTransacao: Dispatch<SetStateAction<transacaoNorm[]>>,
    tema: string
}) {

    const [transacaoOverlay, setTransacaoOverlay] = useState(false);

    const date = new Date();
    const hora = date.getHours();
    const ano = date.getFullYear();
    const dia = date.getDate();

    const meses = [
        "JAN", "FEV", "MAR", "ABR",
        "MAI", "JUN", "JUL", "AGO",
        "SET", "OUT", "NOV", "DEZ"
    ];

    const mes = meses[date.getMonth()];

    let saudacao: string;

    if (hora >= 6 && hora < 12) {
        saudacao = "Bom dia";
    } else if (hora >= 12 && hora < 18) {
        saudacao = "Boa tarde";
    } else {
        saudacao = "Boa noite";
    }

    return (
        <main className="main">

            <section
                className={`${tema} 
                flex justify-between gap-y-6 
                pt-10 px-4 text-white
                
                max-[925px]:flex-col
                max-[925px]:items-start
                
                max-[670px]:pt-6`}
            >

                {/* SAUDAÇÃO */}
                <section>
                    <h2 className="text-3xl max-[670px]:text-2xl">
                        {saudacao},{" "}
                        {
                            nome
                                .split(" ")
                                .map((palavra) =>
                                    palavra.charAt(0).toUpperCase() +
                                    palavra.slice(1).toLowerCase()
                                )
                                .join(" ")
                        }
                    </h2>

                    <p
                        className={
                            tema === "dark"
                                ? "text-texto-secundario"
                                : "texto-black font-bold"
                        }
                    >
                        Resumo das suas finanças
                    </p>
                </section>


                {/* DATA E BOTÃO */}
                <section
                    className="
                    flex items-start gap-x-8 pr-10
                    
                    max-[925px]:pr-0
                    
                    max-[500px]:w-full
                    max-[500px]:flex-col
                    max-[500px]:gap-y-3
                    "
                >

                    {/* DATA */}
                    <div
                        className="
                        flex justify-center gap-x-2
                        border border-borda-forte
                        w-40 rounded-lg p-2
                        
                        max-[500px]:w-full
                        "
                    >
                        <TodayIcon />

                        <p>
                            {dia} {mes} {ano}
                        </p>
                    </div>


                    {/* NOVA TRANSAÇÃO */}
                    <button
                        type="button"
                        className={`
                        ${tema === "dark"
                            ? "bg-white text-black"
                            : "bg-black text-white"
                        }
                        
                        flex items-center justify-center
                        font-bold px-3 py-2
                        cursor-pointer rounded-lg
                        
                        max-[500px]:w-full
                        `}
                        onClick={() => setTransacaoOverlay(true)}
                    >
                        <AddIcon />
                        Nova transação
                    </button>

                </section>

            </section>


            {transacaoOverlay && (
                <FormTransacao
                    setTransacaoOverlay={setTransacaoOverlay}
                    setTransacao={setTransacao}
                    nome={nome}
                />
            )}

            <TransacoesConteudo
                transacao={transacao}
                tema={tema}
            />

            <Graficos
                transacao={transacao}
                tema={tema}
            />

            <TransacoesRecentes
                transacao={transacao}
                tema={tema}
            />

        </main>
    );
}

export default ConteudoPrincipal;