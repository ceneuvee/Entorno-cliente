"use strict";

const pedirDNI = () => {

let intervalo1 = setInterval(()=>{

let numerosDNI = "";

if (numerosDNI.length === 8) clearInterval(intervalo1);

let numeroAux = pedirNumero();
if (comprobarNumero(numeroAux)){

    numerosDNI.concat(numeroAux.toString());

}

}
,5000)

}

const calcularLetraDNI = (dni) => {
    let restoDNI = Math.trunc(parseInt(dni)%23);
    let dniTexto = dni.toString();

    switch (restoDNI){

        case 0:

            dniTexto.concat(`T`);

        case 1:

            dniTexto.concat(`R`);

        case 2:

            dniTexto.concat(`W`);
        
        case 3:

            dniTexto.concat(`A`);

        case 4:

            dniTexto.concat(`G`);

        case 5:

            dniTexto.concat(`M`);
        
        case 6:

            dniTexto.concat(`Y`);

        case 7:

            dniTexto.concat(`F`);

        case 8:

            dniTexto.concat(`P`);

        case 9:

            dniTexto.concat(`D`);
        
        case 10:

            dniTexto.concat(`X`);

        case 11:

            dniTexto.concat(`B`);

        case 12:

            dniTexto.concat(`N`);

        case 13:

            dniTexto.concat(`J`);

        case 14:

            dniTexto.concat(`Z`);

        case 15:

            dniTexto.concat(`S`);

        case 16:

            dniTexto.concat(`Q`);

        case 17:

            dniTexto.concat(`V`);

        case 18:

            dniTexto.concat(`H`);

        case 19:

            dniTexto.concat(`L`);

        case 20:

            dniTexto.concat(`C`);

        case 21:

            dniTexto.concat(`K`);

        case 22:

            dniTexto.concat(`E`);

    }

    return dniTexto;

} 

const pedirNumero = () => {

    return prompt(`Dime un numero`);

}

const comprobarNumero = (numero) => {

    return !isNaN(numero) && numero >= 0;

}

export {calcularLetraDNI, pedirDNI};