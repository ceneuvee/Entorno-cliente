"use strict";

const arrayAleatorio = () => {

    let array = [];
    for (let i=0; i<10;i++){

        array[i] = Math.floor(Math.random() * 10) + 1;

    }

    return array;

}

const arrayMayor5 = (array) => {

    return array.filter((n)=>{

        return n>5;

    })

}

const mostrarArray = (array) => {

    for (let i=0;i<array.length-1;i++){

        console.log(array[i]);

    }

}

export {arrayAleatorio, arrayMayor5, mostrarArray};