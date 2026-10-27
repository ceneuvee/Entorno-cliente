import React, { useState } from "react";
import datos from "./Matriculados.json";
import {Boton} from "./../u3.08/ej1/Boton.jsx";

const Matricula = () => {

    const matriculadosIniciales = datos.discentes;
    const [matriculados, setMatricula] = useState(matriculadosIniciales);
    const [estadoAZ, setEstado] = useState(false);

    const DAW2 = () => {
        
        setMatricula(matriculados.filter((n)=>{

            return n.curso === `2DAW`;

        }))

    }

    const primerCurso = () => {
        
        setMatricula(matriculados.filter((n)=>{

            return n.curso.includes(`1`);

        }))

    }

    const DAW = () => {
        
        setMatricula(matriculados.filter((n)=>{

            return n.curso.includes(`DAW`);

        }))

    }

    const lectura = () => {
        
        setMatricula(matriculados.filter((n)=>{

            return n.aficiones.includes(`lectura`);

        }))

    }

    const ordenar = () => {

        if(!estadoAZ){

            setMatricula(matriculados.toSorted((a,b)=>{

                return a.apellidos.localeCompare(b.apellidos);

            }))

        } else {


            setMatricula(matriculados.toSorted((a,b)=>{

                return b.apellidos.localeCompare(a.apellidos);

            }))

        }

        setEstado(!estadoAZ);

    }

    const reiniciar = () => {

        setMatricula(matriculadosIniciales);

    }

    const desmatricular = (nombre) => {
        
        setMatricula(

            matriculados.filter((n)=>{

                return n.nombre != nombre;

            })

        )

    }


    return (

        <>
            <Boton nombre="Mostrar DAW2" funcion={DAW2}></Boton>
            <Boton nombre="Mostrar primer curso" funcion={primerCurso}></Boton>
            <Boton nombre="Mostrar DAW" funcion={DAW}></Boton>
            <Boton nombre="Mostrar solo lectura" funcion={lectura}></Boton>
            <Boton nombre="Mostrar ordenados" funcion={ordenar}></Boton>
            <Boton nombre="Reiniciar" funcion={reiniciar}></Boton>
            {matriculados.map((v)=>{
                return (
                <ul key={v.id}>

                    <li>{v.nombre}</li>
                    <li>{v.apellidos}</li>
                    <li>{v.curso}</li>
                    <li>{v.aficiones.join(`,`)}</li>
                    <li>{v.comida}</li>
                    <li><Boton nombre="desmatricular" funcion={()=>{desmatricular(v.nombre)}}></Boton></li>

                </ul>
                )
            })}

        </>

    )


}

export default Matricula;