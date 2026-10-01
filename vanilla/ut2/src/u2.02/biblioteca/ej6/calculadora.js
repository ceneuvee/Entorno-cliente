'use strict'

import { mostrar } from "../ej5/mediaAritmetica.js"

const calculadora = (n1,n2,signo) => {

    switch (signo){

        case "+":
            mostrar(suma(n1,n2));
            break;
        
        case "-":
            mostrar(resta(n1,n2));
            break;

        case "*":
            mostrar(multi(n1,n2));
            break;

        case "/":
            mostrar(div(n1,n2));
            break;

        case "%":
            mostrar(potencia(n1,n2));
            break;

    }

}

const suma = (n1,n2) => {
    return n1+n2;
}

const resta = (n1,n2) => {
    return n1-n2;
}

const multi = (n1,n2) => {
    return n1*n2;
}

const div = (n1,n2) => {
    return n1/n2;
}

const potencia = (n1,n2) => {
    return n1%n2;
}

export {calculadora};