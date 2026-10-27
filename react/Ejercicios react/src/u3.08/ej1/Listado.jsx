import { useState } from "react";
import { generarNAleatorio } from "./Funciones.js"
import { Boton } from "./Boton.jsx";

const Listado = () => {

    const listaInicial = [];
    const [lista, setListado] = useState(listaInicial);

    const generar = () => {

        setListado([...lista,generarNAleatorio(lista)]);

    }

    const eliminar = () => {

        setListado([]);

    }

    return (

        <>
        
            <div>

                <Boton nombre="Generar" funcion={generar} ></Boton>
                <Boton nombre="Eliminar" funcion={eliminar}></Boton>

                <ul>

                    {lista.map((v,i,a)=>{

                         return <li key={i}>Numero: {v}</li>

                    })}

                </ul>

            </div>

        </>

    )

}

export default Listado;