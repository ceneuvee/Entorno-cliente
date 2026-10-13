"use strict";

const imprimirTablas = (numero, funcion) => {

    let digitos = [0,1,2,3,4,5,6,7,8,9,10];

    console.log(`La tabla del ${numero} es: `);

    recorrerNumero(numero).map((n1)=>{

        digitos.map((n2)=>{

            console.log(`${n2} : ${funcion(n1,n2)}`);

        } )

    })
}

//Devuelve array
const recorrerNumero = (numero) => {

    let arrayNumeros = [];

    let auxiliar = 0;

    for (let i=numero;i>=2;i--){

        arrayNumeros[numero-i] = i;
        
    }

    return arrayNumeros;
}

const multiplicar = (a,b) => {

    return a*b;

}

export {imprimirTablas, multiplicar};