import logo from "../assets/logo.svg";
import DashboardIcon from '@mui/icons-material/Dashboard';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import SettingsIcon from '@mui/icons-material/Settings';
import { Link } from "react-router-dom";

function Li({emoji,titulo} : {emoji:React.ReactNode,titulo:string}){
        return <li className="flex transition-all duration-300 ease-in-out gap-x-2 lg:hover:bg-[#051c36] px-2 py-3 rounded-lg w-50 lg:hover:text-white">
            {emoji}
            <p>{titulo}</p>
        </li>
    }
function SideBar({nome,tema} : {nome:string,tema:string}){
    
    return (
        <nav className={`${tema} sidebar flex flex-col justify-between h-screen fixed  pt-10 px-10 `}>
            <div className="flex flex-col gap-y-8">
                <section className="flex items-center gap-x-3">
                    <img src={logo} alt="logo finflow" className="w-9.5"/>
                    <Link to={"/inicio/dashboard"}>
                        <h1 className="font-bold text-xl">finflow</h1>
                    </Link>
                </section>
                <section>
                    <ul className="flex flex-col gap-y-5 text-lg">
                        <Link to={"/inicio/dashboard"}>
                            <Li emoji={<DashboardIcon />} titulo="Dashboard" />
                        </Link>
                        <Link to={"/inicio/transacoes"}>
                            <Li emoji={<SwapHorizIcon />} titulo="Transações" />
                        </Link>
                        <Link to={"/inicio/ajustes"}> 
                            <Li emoji={<SettingsIcon />} titulo="Ajustes" />
                        </Link>
                    </ul>
                </section>
            </div>
            <footer className="flex items-center gap-x-2 border-t border-texto-fraco pt-2 pb-5">
                <p className="flex text-white items-center justify-center bg-blue-800 w-10 h-10 rounded-full p-2">
                    {(
                        nome.split(" ")[0][0] +
                        (nome.split(" ")[1]?.[0] ?? "")
                        ).toUpperCase()
                    }
                </p>
                <div>
                    <p>
                        {
                            nome.split(" ")
                            .map((palavra) =>
                                palavra.charAt(0).toUpperCase() +
                                palavra.slice(1).toLowerCase()
                            )
                            .join(" ")
                        }
                    </p>
                    <p className="text-texto-fraco">Gratuito</p>
                </div>
            </footer>
        </nav>
    )
}

export default SideBar;