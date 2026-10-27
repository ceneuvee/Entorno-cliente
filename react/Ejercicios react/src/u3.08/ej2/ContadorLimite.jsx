import React, { useState } from "react";
import { Boton } from "../ej1/Boton.jsx";

const ContadorLimite = () => {

    const numeroInicial = 0;
    const [numero, setNumero] = useState(numeroInicial);

    const incrementar = () => {

        setNumero(numero + 1);

    }

    const decrementar = () => {

        setNumero(numero - 1);

    }

    return (

        <>
        
            <Boton funcion={incrementar} nombre="Incrementar" desactivado={numero>=10}></Boton>
            <Boton funcion={decrementar} nombre="Decrementar" desactivado={numero<=0}></Boton>
            <p>{numero}</p>

        </>

    )
    
}

export default ContadorLimite;