import React from "react";
import Boton from "./Boton.jsx";

const ListadoMatriulas = ({matriculas,eliminarMatricula}) => {

    const recorredor = (alumno) => {
        
        let resultado = [];

            for (let propiedad in alumno){

            if (typeof alumno[propiedad] === "object"){

                resultado = [...resultado, <li> {alumno[propiedad].join(",")} </li>]

            } else {

                resultado = [...resultado, <li> {alumno[propiedad]} </li>]

                }

            }

            return resultado;

    }

    return (
        <>
        {matriculas.map((lista,i)=>{

            return (

                <ul key={i}>

                    {recorredor(lista)}
                    <Boton nombre="eliminarMatricula" funcion={()=>{eliminarMatricula(lista.id)}} />
                </ul>

            )
         })}
         </>
    )
}

export default ListadoMatriulas;