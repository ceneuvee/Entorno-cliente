"use strict";

const calcularLetraDNI = (numero) => {

  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";

  if (!Number.isInteger(numero) || numero < 0 || numero > 99999999) {
    console.log("El DNI debe ser un número entero entre 0 y 99999999.");
  }

  return letras[numero % 23];

}

const pedirDNI = () => {

    let resultado = ""

    let i1 = setInterval(()=>{

        let numero = prompt("numero");

        if (numero != -1 && !isNaN(numero)){

            resultado += calcularLetraDNI(Number(numero));

        } else if (numero == -1) {

            clearInterval(i1);
            console.log(resultado);

        }

    },5000)

}

export {pedirDNI};