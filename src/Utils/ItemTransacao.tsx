import type { transacaoNorm } from "../Componetes/FormTransacao";
import * as utils from "../Utils/TrasacaoUtils";

export function Li({item}:{item:transacaoNorm}){
    return <li>
        <div className="flex justify-between pr-10 text-white">
            <div className="flex items-center gap-x-2">
                <p className={`w-10 text-center rounded-full p-1 ${item.categoria === "salario" ? "bg-[#0C520F] text-[#86EFAC]" : "bg-[#FB2C36] text-[#FCA5A5]"}`}>{utils.iconeCategoria(item.categoria)}</p>
                <div>
                    <p>
                        {item.descricao.charAt(0).toUpperCase() + item.descricao.slice(1).toLowerCase()}
                    </p>

                    <div className="flex gap-x-2 text-texto-secundario">
                        <p>
                            {item.categoria.charAt(0).toUpperCase() + item.categoria.slice(1).toLowerCase()}
                        </p>
                        -
                        <div className="flex gap-x-2">
                            <p>{item.data.split("-")[2]}</p>
                            <p>{utils.mesesDoAno(Number(item.data.split("-")[1]))}</p>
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

