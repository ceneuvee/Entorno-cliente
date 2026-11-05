import React from "react";

const Boton = ({nombre, funcion}) => {

    return (

        <>
        
            <button onClick={funcion}>{nombre}</button>

        </>

    )

}

export default Boton;