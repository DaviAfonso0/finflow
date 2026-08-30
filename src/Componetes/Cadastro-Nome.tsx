import {
    useState
} from "react";

import logo from "../assets/logo.svg";

import type { SubmitEventHandler } from "react";

import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

import * as servico from "../Servico/servico-dados";

import { useNavigate } from "react-router-dom";


function InicioNome({
    selecionarUsuario
}: {
    selecionarUsuario: (nome: string) => void
}) {

    const [nome, setNome] = useState<string>("");

    const [tema] = useState(
        servico.pegarTema()
    );

    const navigate = useNavigate();


    const enviarForm: SubmitEventHandler<HTMLFormElement> = (e) => {

        e.preventDefault();

        servico.cadastrarNome(
            nome,
            selecionarUsuario
        );

        navigate("/inicio/dashboard");

    };


    return (

        <div
            className={`
                ${tema}
                fixed
                inset-0
                w-full
                h-dvh
                max-w-full
                overflow-hidden
                flex
                flex-col
                justify-center
                items-center
                px-4
            `}
        >

            <section
                className="
                    flex
                    flex-col
                    gap-y-1
                    sm:gap-y-2
                    text-center
                    w-full
                    max-w-md
                    min-w-0
                    shrink-0
                "
            >

                <img
                    src={logo}
                    alt="Logo finflow"
                    className="
                        w-10
                        sm:w-12.5
                        block
                        mx-auto
                    "
                />


                <h1
                    className="
                        text-2xl
                        sm:text-3xl
                        font-titulo
                        font-bold
                        wrap-break-word
                    "
                >
                    Bem-Vindo ao finflow
                </h1>


                <p
                    className={`
                        ${
                            tema === "dark"
                                ? "text-texto-secundario"
                                : "text-black"
                        }
                        text-xs
                        sm:text-base
                        wrap-break-word
                    `}
                >
                    Antes de começar, como podemos te chamar?
                </p>

            </section>


            <section
                className="
                    w-full
                    max-w-md
                    min-w-0
                    shrink-0
                    mt-3
                    sm:mt-4
                "
            >

                <form
                    onSubmit={enviarForm}
                    className="
                        flex
                        flex-col
                        gap-y-3
                        sm:gap-y-4
                        text-texto-secundario
                        w-full
                    "
                >

                    <div className="w-full min-w-0">

                        <label
                            htmlFor="inome"
                            className="
                                flex
                                flex-col
                                items-start
                                gap-y-1
                                w-full
                            "
                        >

                            <p
                                className={`
                                    ${
                                        tema === "dark"
                                            ? "text-texto-secundario"
                                            : "text-black"
                                    }
                                    pl-1
                                    font-bold
                                    text-xs
                                    sm:text-base
                                `}
                            >
                                Seu Nome:
                            </p>


                            <input
                                value={nome}
                                onChange={(e) =>
                                    setNome(e.target.value)
                                }
                                type="text"
                                id="inome"
                                placeholder="Digite seu nome"
                                className={`
                                    ${
                                        tema === "dark"
                                            ? "bg-none"
                                            : "bg-black text-white"
                                    }
                                    placeholder:text-texto-fraco
                                    border
                                    outline-none
                                    border-borda
                                    rounded-xl
                                    p-2
                                    pl-3
                                    text-[16px]
                                    w-full
                                    min-w-0
                                    focus:border-[#0D1F14]
                                `}
                                required
                            />

                        </label>

                    </div>


                    <div className="relative w-full min-w-0">

                        <input
                            type="submit"
                            value="Continuar"
                            className={`
                                ${
                                    tema === "dark"
                                        ? "bg-white text-black"
                                        : "bg-black text-white"
                                }
                                cursor-pointer
                                rounded-xl
                                text-center
                                p-2
                                text-sm
                                sm:text-base
                                w-full
                                font-medium
                                transition
                                hover:opacity-90
                            `}
                        />


                        <ArrowRightAltIcon
                            className="
                                absolute!
                                top-1/2!
                                right-[27%]!
                                sm:right-[34%]!
                                -translate-y-1/2!
                            "
                            sx={{
                                color: "black",
                                fontSize: "20px"
                            }}
                        />

                    </div>

                </form>


                <p
                    className={`
                        ${
                            tema === "dark"
                                ? "text-texto-secundario"
                                : "text-black"
                        }
                        text-center
                        mt-3
                        sm:mt-4
                        px-2
                        text-[11px]
                        sm:text-sm
                        wrap-break-word
                    `}
                >
                    Usamos isso apenas para personalizar sua experiência.
                </p>

            </section>

        </div>

    );

}


export default InicioNome;