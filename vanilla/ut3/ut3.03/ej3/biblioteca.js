"use strict";

const pedirDNI = () => {

let numerosDNI = [];
let intervalo1 = setInterval(()=>{

let numeroAux = pedirNumero();

if (numeroAux === "-1"){

    clearInterval(intervalo1);

    let letras = "";

    for (let i=0;i<numerosDNI.length;i++){

        letras += calcularLetrasDNI(numerosDNI[i]);

    }

    //console.log(letras);

} else if (comprobarNumero(numeroAux)) {

    numerosDNI[numerosDNI.length] = numeroAux;

}

}
,1000)

return numerosDNI;

}

const calcularLetrasDNI = (dni) => {

    let restoDNI = parseInt(dni)%23;

    let letras = `TRWAGMYFPDXBNJZSQVHLCKE`;

    return letras[restoDNI];

} 

const pedirNumero = () => {

    return prompt(`Dime un numero`);

}

const comprobarNumero = (numero) => {

    return !isNaN(numero) && numero >= 0;

}

export {calcularLetrasDNI, pedirDNI};