"use strict";

const sumar = (...numeros) => {

    return comprobar(numeros).reduce((a,b)=>{

        return a+b;

    })

}

const comprobar = (numeros = []) => {

    if (numeros.every( (numero) => { 

        return !(isNaN(numero))

        }) && numeros.length >=2){

        return numeros;

    } else {

        console.log("error");

    }

}



export {sumar};