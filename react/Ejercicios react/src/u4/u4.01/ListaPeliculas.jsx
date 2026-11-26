import React from "react";
import Pelicula from "./Pelicula.jsx";

const ListaPeliculas = ({listaPeliculas, quitarPelicula}) => {

    return (
        <>
            {listaPeliculas.map((v,i)=>{

                {return (

                    <Pelicula actores={v.actores} id={i} cartelera={v.cartelera} nombre={v.nombre} resumen={v.resumen} key={i} quitarPeli={()=>{quitarPelicula(v.nombre)}} />

                )}
            })}
        </>

    )

}

export default ListaPeliculas;