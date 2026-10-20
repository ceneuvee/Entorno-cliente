"use strict";

//Esta función solo calcula la letra un DNI.
import { calcularLetrasDNI } from "../ej3/biblioteca.js";

const calcularDNIintervalo = (letra) => {

    let contador = 0;
    for (let i=48357001;i<=48360000;i++){
        let letraDNI = calcularLetrasDNI(i);
        if (letraDNI === letra){ 

            console.log(`${i}${letraDNI}`);
            contador++            

        }
    }

}

export {calcularDNIintervalo};