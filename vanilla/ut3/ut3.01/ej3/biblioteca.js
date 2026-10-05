"use strict";

const calculadoraPropinas = (arrayFacturas=[]) => {

    let arrayPropinas = calculadoraPropinas(arrayFacturas);

    return calcularCantidadesFinales(arrayPropinas, arrayFacturas);

}

const calcularPropinas = (arrayFacturas) => {

    let porcentajeSuma = 1;

    return arrayFacturas.map( (n) => {

        if (n<50) porcentajeSuma = 0.20;
        if (n>50 && n<200) porcentajeSuma = 0.15;
        if (n>200) porcentajeSuma = 0.10;

        return n*porcentajeSuma;

    })

}

const calcularCantidadesFinales = (arrayPropinas, arrayFacturas) => {

    return arrayPropinas.map( (p) => {

        return arrayFacturas.map( (f) => {

            return p+f;

        } )

    } )

}

export {calculadoraPropinas};