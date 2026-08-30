import type {
    Dispatch,
    SetStateAction
} from "react";

import type {
    DadosUsuario,
    transacaoNorm
} from "../Componetes/FormTransacao";



export function pegarNomeUser(): string {

    const nome = localStorage.getItem("nomeUsuario");

    return nome
        ? JSON.parse(nome)
        : "";

}



export function cadastrarNome(
    nome: string,
    selecionarUsuario: (nome: string) => void
): void {

    const dadosSalvos = localStorage.getItem("dadosUsuarios");

    const dadosUsuarios: DadosUsuario[] = dadosSalvos
        ? JSON.parse(dadosSalvos)
        : [];

    const usuario = dadosUsuarios.find(
        (usuario) =>
            usuario.nome.trim().toLowerCase() ===
            nome.trim().toLowerCase()
    );

    // Usuário já existe
    if (usuario) {

        localStorage.setItem(
            "nomeUsuario",
            JSON.stringify(usuario.nome)
        );

        selecionarUsuario(usuario.nome);

        return;
    }

    // Usuário novo
    const novoUsuario: DadosUsuario = {

        nome: nome.trim(),

        transacoes: []

    };

    dadosUsuarios.push(novoUsuario);

    localStorage.setItem(
        "dadosUsuarios",
        JSON.stringify(dadosUsuarios)
    );

    localStorage.setItem(
        "nomeUsuario",
        JSON.stringify(novoUsuario.nome)
    );

    selecionarUsuario(novoUsuario.nome);
}



export function pegarTransacao(
    nome: string
): transacaoNorm[] {

    const dadosSalvos = localStorage.getItem(
        "dadosUsuarios"
    );

    if (!dadosSalvos) {
        return [];
    }

    const dadosUsuarios: DadosUsuario[] =
        JSON.parse(dadosSalvos);

    const usuario = dadosUsuarios.find(
        (usuario) =>
            usuario.nome.trim().toLowerCase() ===
            nome.trim().toLowerCase()
    );

    return usuario
        ? usuario.transacoes
        : [];
}



export function adicionarTransacao(
    transacao: transacaoNorm,
    setTransacao: Dispatch<
        SetStateAction<transacaoNorm[]>
    >,
    nome: string
): void {

    const transacoeAntigas = pegarTransacao(nome);

    const transacoesNovas = [
        ...transacoeAntigas,
        transacao
    ];

    setTransacao(transacoesNovas);

    const dadosSalvos = localStorage.getItem(
        "dadosUsuarios"
    );

    const dadosUsuarios: DadosUsuario[] =
        dadosSalvos
            ? JSON.parse(dadosSalvos)
            : [];

    const usuario = dadosUsuarios.find(
        (usuario) =>
            usuario.nome.trim().toLowerCase() ===
            nome.trim().toLowerCase()
    );

    if (!usuario) {
        return;
    }

    usuario.transacoes = transacoesNovas;

    const dadosUsuariosString =
        JSON.stringify(dadosUsuarios);

    localStorage.setItem(
        "dadosUsuarios",
        dadosUsuariosString
    );
}



export function alterarNome(
    nomeAtual: string,
    novoNome: string,
    setNome: Dispatch<
        SetStateAction<string>
    >
): void {

    const dadosSalvos = localStorage.getItem(
        "dadosUsuarios"
    );

    if (!dadosSalvos) {
        return;
    }

    const dadosUsuarios: DadosUsuario[] =
        JSON.parse(dadosSalvos);

    const usuario = dadosUsuarios.find(
        (usuario) =>
            usuario.nome.trim().toLowerCase() ===
            nomeAtual.trim().toLowerCase()
    );

    if (!usuario) {
        return;
    }

    const usuarioComNovoNome = dadosUsuarios.find(
        (usuario) =>
            usuario.nome.trim().toLowerCase() ===
            novoNome.trim().toLowerCase()
    );

    if (
        usuarioComNovoNome &&
        usuarioComNovoNome !== usuario
    ) {
        return;
    }

    usuario.nome = novoNome.trim();

    localStorage.setItem(
        "dadosUsuarios",
        JSON.stringify(dadosUsuarios)
    );

    localStorage.setItem(
        "nomeUsuario",
        JSON.stringify(usuario.nome)
    );

    setNome(usuario.nome);
}



export function pegarTema(): string {

    const tema = localStorage.getItem("tema");

    if (tema) {
        return tema;
    }

    const temaSistema = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    return temaSistema
        ? "dark"
        : "light";
}



export function adicionarTema(
    tema: string,
    setTema: Dispatch<
        SetStateAction<string>
    >
): void {

    setTema(tema);

    localStorage.setItem(
        "tema",
        tema
    );
}



export function exlusaoTotal(
    nome: string,
    setTransacao: Dispatch<
        SetStateAction<transacaoNorm[]>
    >,
    setNome: Dispatch<
        SetStateAction<string>
    >
): void {

    const dadosSalvos = localStorage.getItem(
        "dadosUsuarios"
    );

    if (!dadosSalvos) {
        return;
    }

    const dadosUsuarios: DadosUsuario[] =
        JSON.parse(dadosSalvos);

    const dadosUsuariosNovos =
        dadosUsuarios.filter(
            (usuario) =>
                usuario.nome.trim().toLowerCase() !==
                nome.trim().toLowerCase()
        );

    localStorage.setItem(
        "dadosUsuarios",
        JSON.stringify(dadosUsuariosNovos)
    );

    localStorage.removeItem(
        "nomeUsuario"
    );

    setNome("");

    setTransacao([]);

    localStorage.removeItem("tema");
}