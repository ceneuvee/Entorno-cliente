"use strict";

const recorredorDeObjetos = (objeto) => {

    for (let propiedad in objeto){

        console.log(`${propiedad} : ${objeto[propiedad]}`);

    }

}

export {recorredorDeObjetos};