"use strict";

const calcularPropinas = (arrayFacturas) => {

    let porcentajeSuma = 1;

    return arrayFacturas.map( (n) => {

        if (n<50) porcentajeSuma = 0.20;
        if (n>=50 && n<=200) porcentajeSuma = 0.15;
        if (n>200) porcentajeSuma = 0.10;

        return n*porcentajeSuma;

    })

}

const calcularCantidadesFinales = (arrayPropinas, arrayFacturas) => {

    return arrayPropinas.map( (n,i) => {

        return n+(arrayFacturas[i]); 

    } )

}

export {calcularPropinas, calcularCantidadesFinales};