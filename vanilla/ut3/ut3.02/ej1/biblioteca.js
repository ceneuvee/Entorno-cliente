"use strict";

const toCani = (texto) => {

    let textoCambiado = alternador(texto).concat(anadirH()).replaceAll(`c`,`k`).replaceAll(`C`,`K`);

    return textoCambiado;

}

const alternador = (texto="") => {

    let textoNuevo = "";

    //cuidado con el .length
    for (let i=0;i<texto.length;i++){

        if (i % 2 == 0){

            textoNuevo += texto.charAt(i).toUpperCase();

        } else{

            textoNuevo += texto.charAt(i).toLowerCase();

        }

    }

    return textoNuevo;

}

const anadirH = () => {

    let numeroH = Math.floor(Math.random()*4)+2;
    let textoH = ``;

    for (let i=0;i<numeroH;i++){

        textoH += `H`;

    }

    return textoH;

}

export {toCani};