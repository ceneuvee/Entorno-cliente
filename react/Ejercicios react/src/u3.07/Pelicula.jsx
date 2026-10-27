import React from "react";
import Actores from "./Actores.jsx";

const Pelicula = ({listaPeliculas}) => {
    return (
    <div>
        {listaPeliculas.map((v,i)=>{
           return ( 
           <>
                <h3>{v.nombre}</h3>
                <img src={v.cartelera} alt="imagenPeli" width="200px" />
                <p>{v.resumen}</p>
                <Actores listaActores={v.actores} />
            </>
           );
        })}
    </div>
    );

}

export default Pelicula;