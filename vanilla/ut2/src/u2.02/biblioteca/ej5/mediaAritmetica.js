'use strict'

function mediaAritmetica(){

    let suma = 0;

    for (let i=0;i<arguments.length-1;i++){

        if (isNaN(arguments[i]) || arguments<0){

            console.log("Tienen que ser numeros positivos");

        } else {

            suma += arguments[i];    

        }

    }

    return suma/arguments.length-1;

}

const mostrar = (media) => {

    console.log(`El resultado es ${media}`)

}

export {mediaAritmetica,mostrar};