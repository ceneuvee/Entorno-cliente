"use strict";

const sumar = (...numeros) => {

    numeros.reduce((a,b)=>{
        return a+b;
    }, 0);

}

const comprobar = (numeros = []) => {

    if (numeros.every( (numero) => 
        { isNaN(numero)}) && numeros.length >=2){

        return numeros;

    } else {

        console.log("error");

    }

}

export {sumar};