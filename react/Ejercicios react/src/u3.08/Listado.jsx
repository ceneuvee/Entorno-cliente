import { useState } from "react";
import { generarNAleatorio } from "./Funciones.js"
import { Boton } from "./Boton.jsx";

const Listado = () => {

    const listaInicial = [];
    const [lista, setListado] = useState(listaInicial);

    const mostarLista = (array=[]) => {

        array.map((n)=>{



        })

    }

    const generar = () => {

        setListado([...listado,generarNAleatorio(lista)]);

    }

    const eliminar = () => {

        setListado([]);

    }

    return (

        <>
        
            <div>

                <Boton nombre={Generar} funcion={generar} ></Boton>
                <Boton nombre={Eliminar} funcion={eliminar}></Boton>

                <ul>

                    {lista.map((n)=>{

                        <li>Numero: {n}</li>

                    })}

                </ul>

            </div>

        </>

    )

}