import ConteudoPrincipal from "./Conteudo-Principal";

import SideBar from "./SideBar";

import type { transacaoNorm } from "../Componetes/FormTransacao";

import type { Dispatch, SetStateAction } from "react";

import { Routes, Route } from "react-router-dom";

import TransacoesCompletas from "./Transacoes-Completas";

import Ajustes from "./Ajustes";


function TelaPrincipal({
    nome,
    transacao,
    setTransacao,
    setNome,
    tema,
    setTema
}: {
    nome: string,
    transacao: transacaoNorm[],
    setTransacao: Dispatch<SetStateAction<transacaoNorm[]>>,
    setNome: Dispatch<SetStateAction<string>>,
    tema: string,
    setTema: Dispatch<SetStateAction<string>>
}) {

    return (

        <div
            className={`
                ${tema}
                conteudo-principal
                w-full
                max-w-full
                min-w-0
            `}
        >

            <nav className="min-w-0 max-w-full">

                <SideBar
                    nome={nome}
                    tema={tema}
                />

            </nav>


            <main
                className="
                    w-full
                    max-w-full
                    min-w-0
                    overflow-x-hidden
                    pb-28
                    lg:pb-0
                "
            >

                <Routes>

                    <Route
                        path="dashboard"
                        element={
                            <ConteudoPrincipal
                                nome={nome}
                                transacao={transacao}
                                setTransacao={setTransacao}
                                tema={tema}
                            />
                        }
                    />


                    <Route
                        path="transacoes"
                        element={
                            <TransacoesCompletas
                                transacao={transacao}
                                tema={tema}
                            />
                        }
                    />


                    <Route
                        path="ajustes"
                        element={
                            <Ajustes
                                setNome={setNome}
                                nome={nome}
                                tema={tema}
                                setTema={setTema}
                                setTransacao={setTransacao}
                            />
                        }
                    />

                </Routes>

            </main>

        </div>

    );

}


export default TelaPrincipal;