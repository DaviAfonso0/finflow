import { useEffect, useState } from "react";

import CadastroNome from "./Componetes/Cadastro-Nome";

import * as servico from "./Servico/servico-dados";

import TelaPrincipal from "./Componetes/Tela-Principal";

import {
    Route,
    Routes,
    useLocation
} from "react-router-dom";

function App() {

    const [nome, setNome] = useState(
        servico.pegarNomeUser()
    );

    const [transacao, setTransacao] = useState(
        servico.pegarTransacao(nome)
    );

    const selecionarUsuario = (nomeNovo: string) => {
        setNome(nomeNovo);
        setTransacao(servico.pegarTransacao(nomeNovo));
    };

    const [tema, setTema] = useState(
        servico.pegarTema()
    );

    // Pega a rota atual
    const { pathname } = useLocation();

    // Sempre que mudar de rota, volta para o topo
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div>

            <Routes>

                <Route
                    path="/"
                    element={
                        <CadastroNome
                            selecionarUsuario={selecionarUsuario}
                        />
                    }
                />

                <Route
                    path="/inicio/*"
                    element={
                        <TelaPrincipal
                            nome={nome}
                            transacao={transacao}
                            setTransacao={setTransacao}
                            setNome={setNome}
                            tema={tema}
                            setTema={setTema}
                        />
                    }
                />

            </Routes>

        </div>
    );
}

export default App;