import type { Dispatch, SetStateAction } from "react";
import type { transacaoNorm } from "../Componetes/FormTransacao";

export function pegarNomeUser(): string{ 
    const nome =  localStorage.getItem("nomeUsuario");
    return nome ? JSON.parse(nome) : "";
}

export function cadastrarNome(nome:string,setNome: Dispatch<SetStateAction<string>>):void {
    setNome(nome)
    const nomeString = JSON.stringify(nome);
    localStorage.setItem("nomeUsuario",nomeString);
}



export function pegarTransacao(): transacaoNorm[]{
    const transacoes = localStorage.getItem("transacao");
    return transacoes ? JSON.parse(transacoes) : [];
}

export function adicionarTransacao(transacao:transacaoNorm,setTransacao:Dispatch<SetStateAction<transacaoNorm[]>>):void{
    const transacoeAntigas = pegarTransacao();
    const transacoesNovas = [...transacoeAntigas,transacao]
    setTransacao(transacoesNovas)
    const transacoesString = JSON.stringify(transacoesNovas)
    localStorage.setItem("transacao",transacoesString)
}

export function alterarNome(nome:string,setNome:Dispatch<SetStateAction<string>>):void{
    localStorage.setItem("nomeUsuario",nome)
    setNome(nome)
}


export function pegarTema(): string{
    const tema = localStorage.getItem("tema");
    if (tema) {
        return tema;
    }

    const temaSistema = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    return temaSistema ? "dark" : "light";
}

export function adicionarTema(tema:string,setTema:Dispatch<SetStateAction<string>>):void{
    setTema(tema)
    localStorage.setItem("tema",tema)
}

export function exlusaoTotal(setTransacao:Dispatch<SetStateAction<transacaoNorm[]>>,setNome:Dispatch<SetStateAction<string>>):void{
    setNome("")
    setTransacao([])
    localStorage.removeItem("nomeUsuario");
    localStorage.removeItem("transacao");
    localStorage.removeItem("tema")

}