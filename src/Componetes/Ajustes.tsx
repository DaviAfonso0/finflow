import {
    useState,
    type Dispatch,
    type SetStateAction,
    type SubmitEventHandler
} from "react";

import type { DadosUsuario, transacaoNorm } from "../Componetes/FormTransacao";

import * as servico from "../Servico/servico-dados";

import AccountBoxIcon from '@mui/icons-material/AccountBox';
import CreateIcon from '@mui/icons-material/Create';
import PaletteIcon from '@mui/icons-material/Palette';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import DeleteIcon from '@mui/icons-material/Delete';
import { useNavigate } from "react-router-dom";


function Ajustes({
    setNome,
    nome,
    tema,
    setTema,
    setTransacao
}: {
    setNome: Dispatch<SetStateAction<string>>,
    nome: string,
    tema: string,
    setTema: Dispatch<SetStateAction<string>>,
    setTransacao: Dispatch<SetStateAction<transacaoNorm[]>>
}) {

    const [inputNome, setInputNome] = useState(false);

    const [novoNome, setNovoNome] = useState<string>("");

    const [mensagem, setMensagem] = useState("");

    const [nomeUsuario] = useState(servico.pegarNomeUser());

    const [nomeConfirma, setNomeConfirma] = useState("");

    const [overlayLimpar, setOverlayLimpar] = useState(false);

    const [erro, setErro] = useState("");

    const navigate = useNavigate();


    const enviarFormTrocaNome: SubmitEventHandler<HTMLFormElement> = (e) => {

        e.preventDefault();

        const novoNomeFormatado = novoNome
            .trim()
            .toLowerCase();

        const dadosSalvos = localStorage.getItem("dadosUsuarios");

        if (!dadosSalvos) {
            return;
        }

        const dadosUsuarios: DadosUsuario[] = JSON.parse(dadosSalvos);

        const nomeTrocadoExiste = dadosUsuarios.some((usuario) =>
            usuario.nome.toLowerCase() === novoNomeFormatado &&
            usuario.nome.toLowerCase() !== nome.toLowerCase()
        );

        if (nomeTrocadoExiste) {
            return mostrarMensagem("Nome em uso digite outro!");
        }

        servico.alterarNome(nome, novoNomeFormatado, setNome);

        setNovoNome("");

        mostrarMensagem("Nome alterado com sucesso!");

    };


    function mostrarMensagem(texto: string) {

        setMensagem(texto);

        setTimeout(() => {

            setMensagem("");

        }, 3000);

    }


    const enviarFormExclusao: SubmitEventHandler<HTMLFormElement> = (e) => {

        e.preventDefault();

        const nomeConfirmaFormatado = nomeConfirma.trim();

        if (nomeConfirmaFormatado !== nomeUsuario) {
            setErro("Nome incorreto!");
            return;
        }

        setErro("");

        servico.exlusaoTotal(nome, setTransacao, setNome);

        navigate("/");
    }


    return (

        <div className={`${tema} flex flex-col gap-y-6 pt-6 sm:pt-10 px-4 sm:px-6 lg:px-10 mb-14 min-h-screen h-auto`}>

            {/* Título */}

            <section className={tema === "dark" ? "text-white" : "text-black"}>

                <h2 className="font-bold text-2xl sm:text-3xl">
                    Ajustes
                </h2>

                <p
                    className={
                        `${tema === "dark"
                            ? "text-texto-secundario"
                            : "text-black font-bold"
                        } text-sm sm:text-base`
                    }
                >
                    Gerencie seu perfil, aparência, notificações e preferências da conta.
                </p>

            </section>


            {/* Perfil */}

            <section className="text-white flex flex-col gap-y-4 bg-fundo-elevado rounded-lg p-4 sm:p-5 border border-borda-forte">

                <div className="flex items-center gap-x-2">

                    <AccountBoxIcon
                        sx={{
                            fontSize: "40px",
                            color: "#5F90CA"
                        }}
                    />

                    <p className="text-lg sm:text-xl font-semibold">
                        Perfil
                    </p>

                </div>


                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 pr-0 sm:pr-2">

                    <div className="flex items-center gap-x-3 text-base sm:text-lg min-w-0">

                        <p className="flex shrink-0 items-center justify-center bg-[#1E3A5F] text-[#A2C8F7] w-10 h-10 rounded-full">

                            {(
                                nome.split(" ")[0][0] +
                                (nome.split(" ")[1]?.[0] ?? "")
                            ).toUpperCase()}

                        </p>


                        <div className="min-w-0">

                            <p className="wrap-break-words">

                                {nome
                                    .split(" ")
                                    .map((palavra) =>
                                        palavra.charAt(0).toUpperCase() +
                                        palavra.slice(1).toLowerCase()
                                    )
                                    .join(" ")
                                }

                            </p>

                            <p className="text-[15px] text-texto-secundario break-all">
                                {nome}@gmail.com
                            </p>

                        </div>

                    </div>


                    <button
                        type="button"
                        className="flex items-center justify-center gap-x-1 p-3 border border-texto-fraco rounded-xl text-center cursor-pointer transition-all duration-300 ease-in-out lg:hover:bg-fundo-hover lg:hover:border-[#5F90CA] w-full sm:w-auto"
                        onClick={() => setInputNome(!inputNome)}
                    >

                        <CreateIcon />

                        Alterar Nome

                    </button>

                </div>


                {/* Formulário */}

                {inputNome && (

                    <form
                        onSubmit={enviarFormTrocaNome}
                        className="flex flex-col sm:flex-row gap-2 pt-2 w-full"
                    >

                        <input
                            type="text"
                            value={novoNome}
                            onChange={(e) => setNovoNome(e.target.value)}
                            placeholder="Digite seu novo nome"
                            className="bg-fundo-base text-white outline-none border border-texto-fraco rounded-lg p-2 text-[16px] focus:border-[#5F90CA] transition w-full min-w-0"
                        />

                        <input
                            type="submit"
                            value="Alterar"
                            className="bg-[#1E3A5F] text-[#A2C8F7] border border-[#2D5680] p-2 rounded-lg cursor-pointer transition lg:hover:bg-[#2D5680] w-full sm:w-auto"
                        />

                    </form>

                )}


                {/* Mensagem */}

                {mensagem && (

                    <h3
                        className={
                            `${mensagem === "Nome em uso digite outro!"
                                ? "bg-[#520C0C] text-[#EF8686]"
                                : "bg-[#0C520F] text-[#86EFAC]"
                            } p-3 rounded-lg wrap-break-word`
                        }
                    >
                        {mensagem}
                    </h3>

                )}

            </section>


            {/* Aparência */}

            <section className="flex flex-col gap-y-4 bg-fundo-elevado rounded-lg p-4 sm:p-5 border border-borda-forte">

                <div className="flex gap-x-2 items-center">

                    <PaletteIcon
                        sx={{
                            fontSize: "40px",
                            color: "#5F90CA"
                        }}
                    />

                    <h2 className="text-lg sm:text-xl font-semibold text-white">
                        Aparência
                    </h2>

                </div>


                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

                    <div>

                        <h4 className="text-[17px] sm:text-[18px] text-white">
                            Tema
                        </h4>

                        <p className="text-texto-secundario text-[14px] sm:text-[15px]">
                            Escolha como o FinFlow deve aparecer para você
                        </p>

                    </div>


                    <div className="flex gap-x-2 bg-fundo-base p-2 rounded-lg text-center border border-borda-forte w-full sm:w-auto">

                        <button
                            type="button"
                            className={
                                `${tema === "dark" ? "bg-[#2D5680]" : ""}
                                text-[#A2C8F7] cursor-pointer p-2 rounded-md
                                transition lg:hover:bg-[#2D5680]
                                flex-1 sm:flex-none`
                            }
                            onClick={() => {
                                servico.adicionarTema("dark", setTema);
                            }}
                        >
                            Dark
                        </button>


                        <button
                            type="button"
                            className={
                                `${tema === "light"
                                    ? "bg-[#DCEBFA] text-[#1E3A5F]"
                                    : "text-[#A2C8F7]"
                                }
                                cursor-pointer p-2 rounded-md
                                transition lg:hover:bg-[#DCEBFA]
                                flex-1 sm:flex-none`
                            }
                            onClick={() => {
                                servico.adicionarTema("light", setTema);
                            }}
                        >
                            Light
                        </button>

                    </div>

                </div>

            </section>


            {/* Zona de Risco */}

            <section className="flex flex-col gap-y-4 bg-[#1A1013] rounded-lg p-4 sm:p-7 border border-[#5C1A1D]">

                <div className="flex items-center gap-x-2">

                    <div className="flex shrink-0 items-center text-[#FFB4B4] p-2 rounded-lg bg-[#5C1A1D]">
                        <ReportProblemIcon />
                    </div>

                    <h4 className="text-[#FFB4B4] font-semibold">
                        Zona de Perigo
                    </h4>

                </div>


                <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-5">

                    <p className="w-full lg:w-150 text-[#C9B8BA]">
                        Excluir todos os seus dados é uma ação permanente. Transações,
                        categorias e preferências serão apagadas e não poderão ser
                        recuperadas.
                    </p>


                    <button
                        className="flex items-center justify-center gap-x-2 cursor-pointer bg-[#B4232A] hover:bg-[#D92D36] transition-colors rounded-lg px-4 py-3 text-white w-full lg:w-auto"
                        onClick={() => {
                            setOverlayLimpar(true);
                        }}
                    >

                        <DeleteIcon />

                        <p>Excluir todos os dados</p>

                    </button>

                </div>

            </section>


            {/* Modal */}

            {overlayLimpar && (

                <div className="fixed inset-0 z-1000 flex items-center justify-center bg-black/70 backdrop-blur-sm px-3 sm:px-4">

                    <div className="w-full max-w-lg rounded-xl border border-[#5C1A1D] bg-[#1A1013] p-5 sm:p-7 shadow-2xl flex flex-col gap-y-5 max-h-[90vh] overflow-y-auto">

                        <div className="flex flex-col gap-y-2">

                            <h2 className="text-lg sm:text-xl font-semibold text-[#FFB4B4]">
                                Confirmar exclusão de todos os dados
                            </h2>

                            <p className="text-[#C9B8BA]">
                                Esta ação é permanente e não poderá ser desfeita.
                            </p>

                            <p className="text-[#C9B8BA]">

                                Para confirmar, digite exatamente{" "}

                                <strong className="text-[#FFB4B4] break-all">
                                    {nomeUsuario}
                                </strong>

                                {" "}abaixo:

                            </p>

                        </div>


                        <form
                            className="flex flex-col gap-y-4"
                            onSubmit={enviarFormExclusao}
                        >

                            <input
                                type="text"
                                value={nomeConfirma}
                                onChange={(e) => setNomeConfirma(e.target.value)}
                                placeholder={`Digite ${nomeUsuario}`}
                                className="w-full rounded-lg border border-[#6B2A2E] bg-[#24171A] px-4 py-3 text-white outline-none transition focus:border-[#B4232A] text-[16px]"
                            />


                            <p className="px-3 py-2 text-sm text-[#FF8A8A] wrap-break-word">
                                {erro}
                            </p>


                            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">

                                <button
                                    type="button"
                                    className="cursor-pointer rounded-lg bg-[#2A1C1F] px-4 py-3 text-[#C9B8BA] transition hover:bg-[#382529] w-full sm:w-auto"
                                    onClick={() => setOverlayLimpar(false)}
                                >
                                    Cancelar
                                </button>


                                <input
                                    type="submit"
                                    value="Excluir todos os dados"
                                    className="cursor-pointer rounded-lg bg-[#B4232A] px-4 py-3 text-white transition hover:bg-[#D92D36] w-full sm:w-auto"
                                />

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </div>

    );
}

export default Ajustes;