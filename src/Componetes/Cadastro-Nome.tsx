import { useState,type Dispatch, type SetStateAction } from "react";
import logo from "../assets/logo.svg";
import type { SubmitEventHandler } from "react";
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import * as servico from "../Servico/servico-dados"
import { useNavigate } from "react-router-dom";

function InicioNome({ setNomeAtualizar }: { setNomeAtualizar: Dispatch<SetStateAction<string>> }) {
    const [nome,setNome] = useState<string>("");
    const [tema] = useState(servico.pegarTema())
    const navigate = useNavigate()
    const enviarForm:SubmitEventHandler<HTMLFormElement> = (e) => {
        e.preventDefault();
        servico.cadastrarNome(nome,setNomeAtualizar)
        navigate("/inicio/dashboard")
    }
    return(
        <div className={`${tema} flex flex-col justify-center items-center h-screen gap-8`}>
            <section className="flex flex-col gap-y-3 text-center -mt-8">
                <img src={logo} alt="Logo finflow" className={"w-12.5 block m-auto"}/>
                <h1 className="text-3xl font-titulo font-bold">Bem-Vindo ao finflow</h1>
                <p className={`${tema === "dark" ? "text-texto-secundario" : "text-black"}`}>Antes de começar,como podemos te chamar?</p>
            </section>
            <section className="w-full max-w-md">
                <form onSubmit={enviarForm} className="flex flex-col  gap-y-5 text-texto-secundario">
                    <div>
                        <label htmlFor="inome" className="flex flex-col items-start ">
                            <p className={`${tema === "dark" ? "text-texto-secundario" : "text-black"} pl-1 font-bold`}>Seu Nome:</p>
                            <input value={nome} onChange={(e) => setNome(e.target.value)} type="text" id="inome" placeholder="Digite seu nome" className={`${tema === "dark" ? "bg-none" : "bg-black text-white"} placeholder:text-texto-fraco border outline-none border-borda rounded-xl p-2 pl-4 text-[16px] w-full focus:border-[#0D1F14]`} required/>
                        </label>
                    </div>
                    <div className="relative">
                        <input type="submit" value="Continuar" className={`${tema === "dark" ? "bg-white text-black" : "bg-black text-white"} cursor-pointer rounded-xl text-center p-2 w-full`}/>
                        <ArrowRightAltIcon sx={{position: "absolute",top: "20%",right: "34%",color: "black"}}/>
                    </div>
                </form>
                <p className={`${tema === "dark" ? "text-texto-secundario" : "text-black"} text-center mt-4`}>Usamos isso apenas para personalizar sua experiência.</p>
            </section>
        </div>
    )
}

export default InicioNome;