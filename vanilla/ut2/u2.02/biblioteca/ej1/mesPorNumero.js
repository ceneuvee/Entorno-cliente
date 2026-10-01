'use strict'

import { estaEntre1y12 } from "./estaEntre1y12.js";

const mesPorNumero = (numeroMes) => {

    let mesFinal = "";

    if (estaEntre1y12(numeroMes)){

        switch (numeroMes){
        case 1:
            mesFinal = "Enero";
            break;
        case 2:
            mesFinal = "Febrero";
            break;
        case 3:
            mesFinal = "Marzo";
            break;
        case 4:
            mesFinal = "Abril";
            break;
        case 5:
            mesFinal = "Mayo";
            break;
        case 6:
            mesFinal = "Junio";
            break;
        case 7:
            mesFinal = "Julio";
            break;
        case 8:
            mesFinal = "Agosto";
            break;
        case 9:
            mesFinal = "Septiembre";
            break;
        case 10:
            mesFinal = "Octubre";
            break;
        case 11:
            mesFinal = "Noviembre";
            break;
        case 12:
            mesFinal = "Diciembre";
            break;
        default:
            mesFinal = "Número de mes no válido";
    }

    } else {

        mesFinal = "tus muertos";

    }

    return mesFinal;

}

export {mesPorNumero};