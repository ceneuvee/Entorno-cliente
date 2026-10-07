"use strict";

const sumar = (...numeros) => {

    if (comprobar(numeros)){

        return numeros.reduce((a,b) => {

            return a+b;

        } )

    }

}

const comprobar = (numeros = []) => {

    if (numeros.every( (numero) => { 
            return !(isNaN(numero))
        }) && numeros.length >=2){

        return numeros;

    }

}

export {sumar};