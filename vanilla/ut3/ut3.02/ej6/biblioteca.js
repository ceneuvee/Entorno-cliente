"use strict";

const comprobarNPrimo = (n) => {

    if (n <= 1) {
    return false;
    }
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true; 

}

const comprobarNPalindromo = (n) => {

    const str = n.toString();
    const strInvertido = str.split('').reverse().join('');
    return str === strInvertido;

}

const comprobadorNumeros = () => {
    let arrayNumeros = [];
    let acumulador = 0;
    for (let i=0;i<=100000;i++){
        
        if (comprobarNPalindromo(i) && comprobarNPrimo(i)){
            arrayNumeros[acumulador] = i;
            acumulador++;

        }

    }

    return arrayNumeros;

} 

const imprimirArray = (array=[]) => {

    array.map((n)=>{

        console.log(n);

    })

}

export {comprobadorNumeros, imprimirArray};