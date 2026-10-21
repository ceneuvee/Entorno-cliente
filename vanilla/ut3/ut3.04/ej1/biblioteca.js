"use strict";


const mostrarEnMayuscula = (arrayCadenas) => {

    arrayCadenas.map((n)=>{

        console.log(n.toUpperCase());

    })

}

const nombresAlReves = (array) => {

    return [...array].sort().reverse();

}

const devolverJson = (array) => {

    return array.map((v,i,a)=>{

        return {

            Indice : i,
            Nombre : v

        }

    })

}

const recorrerJson = (objeto) => {

    for (let propiedad in objeto){

        console.log(`${propiedad} :`, objeto[propiedad]);

    }

}

export {mostrarEnMayuscula, nombresAlReves, devolverJson, recorrerJson}