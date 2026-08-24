import { useState } from "react";
import CadastroNome from "./Componetes/Cadastro-Nome";
import * as servico from "./Servico/servico-dados"
import TelaPrincipal from "./Componetes/Tela-Principal";
import { Route, Routes } from "react-router-dom";

function App(){
  const [nome,setNome] = useState(servico.pegarNomeUser());
  const [transacao,setTransacao] = useState(servico.pegarTransacao());
  const [tema,setTema] = useState(servico.pegarTema())
  return(
    <div>
      <Routes>
          <Route path="/" element={<CadastroNome setNomeAtualizar={setNome}/> }></Route>
          <Route path="/inicio/*" element={<TelaPrincipal nome={nome} transacao={transacao} setTransacao={setTransacao} setNome={setNome} tema={tema} setTema={setTema}/>}></Route>
      </Routes>
    </div>
  )
}

export default App;