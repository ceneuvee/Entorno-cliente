"use strict";

const recorredorDeObjetos = (objeto) => {

    for (let propiedad in objeto){

        let valor = objeto[propiedad];

        if (typeof valor === "number"){ console.log(`numero`,valor); }
        else if (typeof valor === "string") {console.log(`string`, valor);}
        else if (Array.isArray(valor)) {console.log(`Array`, valor);}
        else if (typeof propiedad === "function"){

            console.log(propiedad());

        }
    }
}

export {recorredorDeObjetos};