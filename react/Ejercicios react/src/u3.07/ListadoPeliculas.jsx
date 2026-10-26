import React from "react";
import Pelicula from "./Pelicula.jsx";

const ListadoPeliculas = ({peliculas}) => {

    return peliculas.map((v,i,a)=>{

        return <Pelicula key={i} titulo={v.titulo}
         listaElenco={v.elenco} cartel={v.cartel} resumen={v.resumen} />

    })
}

export default ListadoPeliculas;