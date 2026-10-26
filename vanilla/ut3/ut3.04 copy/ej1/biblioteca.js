"use strict";

export const del1al9 = () => {

    let arrayAleatorio = [];

    for (let i=0;arrayAleatorio.length<9;){

        let numeroAleatorio = Math.floor(Math.random()*9)+1;
        if (!arrayAleatorio.includes(numeroAleatorio)){
            
            arrayAleatorio[i] = numeroAleatorio;
            i++;

        }
    }

    return arrayAleatorio;

}

export const comprobarRepetidos9 = (array) => {

    let seRepite = false;
    if (array.length === 9){
    for (let i=0;i<array.length;i++){
        for (let j=i+1;j<array.length;j++){

            if (array[i] === array[j]) seRepite=true;
            
            }
        }
    }

    return seRepite;
}