'use strict';

const potencia = (n1, n2) => {

    if (isNaN(n1) || isNaN(n2)){

        console.log("Error");

    }

    let resultado = 1;
    let contador = 0;

    while (contador < n2){
        resultado = resultado * n1;
        contador++;
    }

    console.log(`El resutlado es ${resultado}`);

} 

export {potencia};