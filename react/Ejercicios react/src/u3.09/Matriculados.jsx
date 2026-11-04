import React, { useState } from "react";
import datos from "./Matriculados.json";
import ListadoMatriculas from "./ListadoMatriculas.jsx";
import Boton from "./Boton.jsx";

const Matriculados = () => {

    const matriculasIniciales = datos.discentes;
    const [matriculas, setMatriculas] = useState(matriculasIniciales);
    const [ordenado, setOrdenado] = useState(false);

    const ordenar = () => {


        if (!ordenado){

            setMatriculas(matriculas.toSorted((a,b)=>{

                return a.nombre.localeCompare(b.nombre);

        }))
        
        } else {

            setMatriculas(matriculas.toSorted((a,b)=>{

                return b.nombre.localeCompare(a.nombre);

        }))

        }

    setOrdenado(!ordenado);

    }

    const eliminarMatricula = (matriculaID) => {

        setMatriculas(matriculas.filter((v,i)=>{

            return matriculaID!=v.id;

        }))

    }

    return (

        <>
            <Boton funcion={ordenar} nombre="ordenar"/>
            <ListadoMatriculas matriculas={matriculas} eliminarMatricula={eliminarMatricula} />

        </>

    )

}

export default Matriculados;