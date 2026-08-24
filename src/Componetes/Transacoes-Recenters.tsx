import type { transacaoNorm } from "../Componetes/FormTransacao";
import AttachMoneyIcon from '@mui/icons-material/AttachMoney'; // Salário
import RestaurantIcon from '@mui/icons-material/Restaurant'; // Alimentação
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus'; // Transporte
import HomeIcon from '@mui/icons-material/Home'; // Moradia
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety'; // Saúde
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'; // Academia
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'; // Lazer
import SchoolIcon from '@mui/icons-material/School'; // Assinaturas/estudos
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'; // Outros
import { Link } from "react-router-dom";



function iconeCategoria(categoria:string){
    if(categoria === "salario"){
        return <AttachMoneyIcon/>
    } else if (categoria === "alimentacao"){
        return <RestaurantIcon/>
    } else if (categoria === "transporte"){
        return <DirectionsBusIcon/>
    } else if (categoria === "moradia"){
        return <HomeIcon/>
    } else if (categoria === "saude"){
        return <HealthAndSafetyIcon/>
    } else if (categoria === "academia"){
        return <FitnessCenterIcon/>
    } else if (categoria === "lazer"){
        return <SportsEsportsIcon/>
    } else if (categoria === "assinaturas"){
        return <SchoolIcon/>
    } else {
        return <MoreHorizIcon/>
    }
} 

function mesesDoAno(mes:number): string{
    switch (mes) {
        case 1:
            return "Jan";
        case 2:
            return "Fev";
        case 3: 
            return "Mar";
        case 4: 
            return "Abr";
        case 5:
            return "Mai";
        case 6:
            return "Jun";
        case 7:
            return "Jul";
        case 8:
            return "Ago";
        case 9:
            return 'Set';
        case 10: 
            return "Out";
        case 11: 
            return "Nov";
        case 12:
            return "Dez";
        default:
            return "";
    }
}

function Li({item,tema}:{item:transacaoNorm,tema:string}){
    return <li>
        <div className="flex justify-between pr-10">
            <div className="flex items-center gap-x-2">
                <p className={`w-10 text-center rounded-full p-1 ${item.categoria === "salario" ? "bg-[#0C520F] text-[#86EFAC]" : "bg-[#FB2C36] text-[#FCA5A5]"}`}>{iconeCategoria(item.categoria)}</p>
                <div>
                    <p className={`${tema === "dark" ? "text-white" : "text-black"}`}>
                        {item.descricao.charAt(0).toUpperCase() + item.descricao.slice(1).toLowerCase()}
                    </p>

                    <div className={`${tema === "dark" ? "text-texto-secundario" : 'text-black'} flex gap-x-2`}>
                        <p>
                            {item.categoria.charAt(0).toUpperCase() + item.categoria.slice(1).toLowerCase()}
                        </p>
                        -
                        <div className="flex gap-x-2">
                            <p>{item.data.split("-")[2]}</p>
                            <p>{mesesDoAno(Number(item.data.split("-")[1]))}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`flex ${item.categoria === "salario" ? "text-[#0C520F]" : "text-[#FB2C36]"}`}>
                <p>{item.categoria === "salario" ? "+" : "-"}</p>
                <p>{item.valor}</p>
            </div>
        </div>
    </li>
}



function TransacoesRecentes({transacao,tema} : {transacao:transacaoNorm[],tema:string}){
    return(
        <div className={`${tema} pt-3 pb-5 pl-5`}>
            {transacao.length > 0 && (
                <div>
                    <div className="flex justify-between pr-10 items-center mb-4">
                        <h2 className="text-xl">Transações Recentes</h2>
                        <Link to={"/inicio/transacoes"}>
                             <button type="button" className="text-[#5F90CA] cursor-pointer font-bold hover:text-[#a2c8f7]">Ver todas</button>
                        </Link>
                    </div>
                    <ul className="flex flex-col gap-y-6">
                        {[...transacao].reverse().slice(0,6).map((t) => (
                            <Li key={t.id} item={t} tema={tema}/>
                        ))}
                    </ul>
                </div>
                
            )}
        </div>
    )
}

export default TransacoesRecentes;