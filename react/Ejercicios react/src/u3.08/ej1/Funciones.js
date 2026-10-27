'use strict'

export const generarNAleatorio = (array=[]) => {
    while (true){

        let nAleatorio = Math.floor(Math.random()*100)+1;

        if (!array.includes(nAleatorio))
             return nAleatorio;

    }

}