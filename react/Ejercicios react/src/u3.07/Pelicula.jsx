import React from "react";
import Actores from "./Actores.jsx";
import { Boton } from "../u3.08/Boton.jsx";

const Pelicula = ({id,nombre,cartelera,resumen,actores, quitarPeli}) => {

    return (
             
                <div key={id}>
                    <h3>{nombre}</h3>
                    <img src={cartelera} alt="imagenPeli" width="200px" />
                    <p>{resumen}</p>
                    <Actores listaActores={actores} />
                    <Boton nombre="Quitar Pelicula" funcion={quitarPeli} />
                </div>
            
           );

}

export default Pelicula;