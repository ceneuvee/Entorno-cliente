"use strict";

import { calcularLetrasDNI } from "../ej3/biblioteca.js";

const obtenerLetras = (arrayDNI=[]) => {

    return arrayDNI.map((n)=>{

        return calcularLetrasDNI(n);

    })

}

//123123123
//A
const arrayDNICompleto = (arrayDNI,arrayLetras) => {

    return arrayDNI.map((v,i,a)=>{

        return `${v}${arrayLetras[i]}`

    })

}

const calcularListaDNI = (arrayDNI, letra) => {

    return arrayDNI.map((n="")=>{

        return n.includes(letra) ?? n;

    })

}

const imprimirDNI = (arrayDNI) => {

    arrayDNI.map((n)=>{

        console.log(n);

    })

}

export {obtenerLetras, calcularListaDNI, arrayDNICompleto, imprimirDNI};