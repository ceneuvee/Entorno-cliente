import React from "react";
import Elenco from "./Elenco";

const Pelicula = ({titulo,cartel,resumen,listaElenco}) => {

    return (

        <>
        
            <div>

                <h2>{titulo}</h2><br/>
                <img src={cartel} alt="imgPortada" />
                <p>{resumen}</p>
                <Elenco listaElenco={listaElenco}/>

            </div>
            <br />

        </>

    )

}

export default Pelicula;