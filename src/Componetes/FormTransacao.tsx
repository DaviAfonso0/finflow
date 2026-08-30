import ClearIcon from '@mui/icons-material/Clear';

import {
    useEffect,
    useState,
    type Dispatch,
    type SetStateAction
} from 'react';

import { type SubmitEventHandler } from 'react';

import * as servico from "../Servico/servico-dados";


export type transacaoNorm = {

    id: string;

    descricao: string;

    valor: number | "";

    data: string | "";

    receita: false | string;

    despesa: false | string;

    categoria: string;

    observacao: string;

};

export type DadosUsuario = {
    nome: string;
    transacoes:transacaoNorm[];
}


function FormTransacao({

    setTransacaoOverlay,

    setTransacao,

    nome

}: {

    setTransacaoOverlay: Dispatch<SetStateAction<boolean>>,

    setTransacao: Dispatch<SetStateAction<transacaoNorm[]>>,

    nome:string

}) {

    const [descricao, setDescricao] = useState("");

    const [valor, setValor] = useState<number | "">("");

    const [data, setData] = useState("");

    const [receita, setReceita] = useState<string | false>(false);

    const [despesa, setDespesa] = useState<string | false>(false);

    const [categoria, setCategoria] = useState("");

    const [observacao, setObservacao] = useState("");


    /*
     * Impede o body da página de ter uma segunda rolagem
     * enquanto o modal estiver aberto.
     */
    useEffect(() => {

        document.body.style.overflow = "hidden";

        return () => {

            document.body.style.overflow = "";

        };

    }, []);


    const enviarForm: SubmitEventHandler<HTMLFormElement> = (e) => {

        e.preventDefault();

        const novaTransacao: transacaoNorm = {

            id: crypto.randomUUID(),

            descricao,

            valor,

            data,

            receita,

            despesa,

            categoria,

            observacao

        };

        servico.adicionarTransacao(
            novaTransacao,
            setTransacao,
            nome
        );

        setDescricao("");
        setValor("");
        setData("");
        setReceita(false);
        setDespesa(false);
        setCategoria("");
        setObservacao("");

    };


    return (

        <div
            className="
                fixed
                inset-0
                z-1000
                flex
                justify-center
                items-start
                overflow-y-auto
                overscroll-contain
                bg-black/60
                py-0
                sm:py-5
            "
        >

            <div
                className="
                    bg-fundo-elevado
                    w-full
                    min-h-screen
                    sm:w-150
                    sm:min-h-0
                    sm:h-auto
                    p-4
                    rounded-none
                    sm:rounded-lg
                "
            >

                <section
                    className="
                        flex
                        items-center
                        justify-between
                        text-white
                    "
                >

                    <div>

                        <h2 className="text-2xl">
                            Nova Transação
                        </h2>

                        <p className="text-texto-secundario">
                            Preencha os dados do lançamento.
                        </p>

                    </div>

                    <button
                        type="button"
                        className="cursor-pointer"
                        onClick={() => setTransacaoOverlay(false)}
                    >

                        <ClearIcon
                            sx={{
                                fontSize: "30px"
                            }}
                        />

                    </button>

                </section>


                <form
                    onSubmit={enviarForm}
                    className="
                        flex
                        flex-col
                        gap-y-4
                        mt-4
                        text-white
                        max-w-2xl
                        mx-auto
                    "
                >

                    <div>

                        <label
                            htmlFor="i-descri"
                            className="
                                flex
                                flex-col
                                gap-y-1.5
                                text-sm
                                font-medium
                            "
                        >

                            Descrição

                            <input
                                type="text"
                                value={descricao}
                                onChange={(e) =>
                                    setDescricao(e.target.value)
                                }
                                id="i-descri"
                                className="
                                    border
                                    border-borda-forte
                                    bg-fundo-elevado
                                    rounded-lg
                                    text-[16px]
                                    outline-none
                                    px-3
                                    py-2.5
                                    focus:border-gray-400
                                    transition
                                "
                                placeholder="Ex: supermercado, salário..."
                                required
                            />

                        </label>

                    </div>


                    <div className="grid grid-cols-2 gap-x-5">

                        <div>

                            <label
                                htmlFor="i-valor"
                                className="
                                    flex
                                    flex-col
                                    gap-y-1.5
                                    text-sm
                                    font-medium
                                "
                            >

                                Valor

                                <input
                                    type="number"
                                    id="i-valor"
                                    value={valor}
                                    onChange={(e) =>
                                        setValor(
                                            e.target.value === ""
                                                ? ""
                                                : Number(e.target.value)
                                        )
                                    }
                                    className="
                                        border
                                        border-borda-forte
                                        bg-fundo-elevado
                                        rounded-lg
                                        text-[16px]
                                        outline-none
                                        px-3
                                        py-2.5
                                        w-full
                                        focus:border-gray-400
                                        transition
                                    "
                                    placeholder="R$ 0,00"
                                    required
                                />

                            </label>

                        </div>


                        <div>

                            <label
                                htmlFor="i-data"
                                className="
                                    flex
                                    flex-col
                                    gap-y-1.5
                                    text-sm
                                    font-medium
                                "
                            >

                                Data

                                <input
                                    type="date"
                                    id="i-data"
                                    value={data}
                                    onChange={(e) =>
                                        setData(e.target.value)
                                    }
                                    className="
                                        border
                                        border-borda-forte
                                        bg-fundo-elevado
                                        rounded-lg
                                        text-sm
                                        outline-none
                                        px-3
                                        py-2.5
                                        w-full
                                        focus:border-gray-400
                                        transition
                                    "
                                    required
                                />

                            </label>

                        </div>

                    </div>


                    <div className="flex flex-col gap-y-1.5">

                        <h3 className="text-sm font-medium">
                            Tipo
                        </h3>

                        <div className="grid grid-cols-2 gap-x-5">

                            <input
                                type="button"
                                value="Receita"
                                onClick={() => {

                                    setReceita("Receita");

                                    setDespesa(false);

                                }}
                                className={`
                                    border
                                    rounded-lg
                                    py-2.5
                                    font-medium
                                    cursor-pointer
                                    transition
                                    ${
                                        receita !== false
                                            ? "border-emerald-400 bg-emerald-900/60 text-emerald-300"
                                            : "border-emerald-700/60 bg-emerald-950/40 text-emerald-400 hover:bg-emerald-900/50 hover:border-emerald-500"
                                    }
                                `}
                            />


                            <input
                                type="button"
                                value="Despesa"
                                onClick={() => {

                                    setDespesa("Despesa");

                                    setReceita(false);

                                }}
                                className={`
                                    border
                                    rounded-lg
                                    py-2.5
                                    font-medium
                                    cursor-pointer
                                    transition
                                    ${
                                        despesa !== false
                                            ? "border-red-400 bg-red-900/60 text-red-300"
                                            : "border-red-700/60 bg-red-950/40 text-red-400 hover:bg-red-900/50 hover:border-red-500"
                                    }
                                `}
                            />

                        </div>

                    </div>


                    <div className="flex flex-col gap-y-1.5">

                        <label
                            htmlFor="i-categoria"
                            className="text-sm font-medium"
                        >
                            Categoria
                        </label>

                        <select
                            required
                            id="i-categoria"
                            value={categoria}
                            onChange={(e) =>
                                setCategoria(e.target.value)
                            }
                            className="
                                border
                                border-borda-forte
                                bg-fundo-elevado
                                text-white
                                rounded-lg
                                w-full
                                p-2.5
                                text-sm
                                outline-none
                                focus:border-gray-400
                                transition
                            "
                        >

                            <option value="">
                                Selecione uma categoria
                            </option>

                            <option value="salario">
                                Salário
                            </option>

                            <option value="alimentacao">
                                Alimentação
                            </option>

                            <option value="transporte">
                                Transporte
                            </option>

                            <option value="moradia">
                                Moradia
                            </option>

                            <option value="saude">
                                Saúde
                            </option>

                            <option value="academia">
                                Academia
                            </option>

                            <option value="lazer">
                                Lazer
                            </option>

                            <option value="assinaturas">
                                Assinaturas
                            </option>

                            <option value="outros">
                                Outros
                            </option>

                        </select>

                    </div>


                    <div className="flex flex-col gap-y-1.5">

                        <div className="flex items-center gap-x-2 text-sm">

                            <label
                                htmlFor="i-obs"
                                className="font-medium"
                            >
                                Observação
                            </label>

                            <span className="text-gray-500 text-xs">
                                (opcional)
                            </span>

                        </div>


                        <textarea
                            id="i-obs"
                            value={observacao}
                            onChange={(e) =>
                                setObservacao(e.target.value)
                            }
                            className="
                                border
                                border-borda-forte
                                bg-fundo-elevado
                                rounded-lg
                                p-2.5
                                text-[16px]
                                outline-none
                                resize-none
                                h-20
                                focus:border-gray-400
                                transition
                            "
                            placeholder="Adicione um detalhe..."
                        />

                    </div>


                    <div className="flex justify-end gap-x-3 pt-1">

                        <input
                            type="button"
                            value="Cancelar"
                            className="
                                border
                                border-borda-forte
                                rounded-lg
                                py-2
                                px-5
                                text-sm
                                font-medium
                                cursor-pointer
                                hover:bg-white/5
                                transition
                            "
                            onClick={() =>
                                setTransacaoOverlay(false)
                            }
                        />


                        <input
                            type="submit"
                            value="Salvar transação"
                            className="
                                bg-white
                                text-black
                                rounded-lg
                                py-2
                                px-5
                                text-sm
                                font-semibold
                                cursor-pointer
                                hover:bg-gray-200
                                transition
                            "
                        />

                    </div>

                </form>

            </div>

        </div>

    );
}


export default FormTransacao;