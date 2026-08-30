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
                h-dvh
                min-h-0
                overflow-hidden
                flex
                flex-col
                justify-center
                items-center
                px-4
                gap-4
                sm:gap-6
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
                    `}
                >
                    Antes de começar, como podemos te chamar?
                </p>

            </section>

            <section
                className="
                    w-full
                    max-w-md
                    shrink-0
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
                    "
                >

                    <div>

                        <label
                            htmlFor="inome"
                            className="
                                flex
                                flex-col
                                items-start
                                gap-y-1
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
                                    sm:text-[16px]
                                    w-full
                                    focus:border-[#0D1F14]
                                `}
                                required
                            />

                        </label>

                    </div>

                    <div className="relative">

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
                                sm:p-2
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
                    `}
                >
                    Usamos isso apenas para personalizar sua experiência.
                </p>

            </section>

        </div>
    );
}

export default InicioNome;