"use strict";

const calcular = (funcion1, funcion2, funcion3)=>{

    let arrayNAleatorios = funcion1(10);
    let arrayNAleatorios2 = funcion1(10);

    let arraySumas = funcion2(arrayNAleatorios,arrayNAleatorios2);

    funcion3(arraySumas);

}

const generarArrayNAleatorios = (cantidadN) => {

    let arrayVacio = [];

    for (let i=0;i<cantidadN;i++){

        arrayVacio[i] = Math.floor(Math.random()*100)+1;

    }

    return arrayVacio;

}

const sumarArrays = (array1=[], array2=[]) => {

    if (array1.length === array2.length){

        let arraySumas = [];

        for (let i=0;i<array1.length;i++){

                arraySumas[i] = array1[i]+array2[array2.length-1-i];

        }

        return arraySumas;

    } else {

        console.log("los arrays no son igual de largos")

    }

}

const imprimirArray = (array=[]) => {

    array.forEach((n)=>{

        console.log(`El numero ${n} \n`)

    })

}

export {sumarArrays, generarArrayNAleatorios, calcular, imprimirArray};