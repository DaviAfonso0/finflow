import AttachMoneyIcon from '@mui/icons-material/AttachMoney'; // Salário
import RestaurantIcon from '@mui/icons-material/Restaurant'; // Alimentação
import DirectionsBusIcon from '@mui/icons-material/DirectionsBus'; // Transporte
import HomeIcon from '@mui/icons-material/Home'; // Moradia
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety'; // Saúde
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter'; // Academia
import SportsEsportsIcon from '@mui/icons-material/SportsEsports'; // Lazer
import SchoolIcon from '@mui/icons-material/School'; // Assinaturas/estudos
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'; // Outros


export function iconeCategoria(categoria:string){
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

export function mesesDoAno(mes:number): string{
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

