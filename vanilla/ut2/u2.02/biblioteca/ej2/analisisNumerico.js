'use strict'

const analisisNumerico = (n) => {

    let resultadoFinal = "";

    if (isNaN(n)){

        resultadoFinal = "tus muertos";

    } else {

        if ((n%2)===0){

            if (n<0){

                if (esPrimo(n)){

                    resultadoFinal = "El numero es negativo, par y primo"

                } else {

                    resultadoFinal = "El numero es negativo, par, pero no primo"

                }

            } else {

                if (esPrimo(n)){

                    resultadoFinal = "El numero es positivo, par y primo"

                } else {

                    resultadoFinal = "El numero es positivo, par, pero no primo"

                }

            }

        } else {

            if (n<0){

                if (esPrimo(n)){

                    resultadoFinal = "El numero es negativo, impar y primo"

                } else {

                    resultadoFinal = "El numero es negativo, impar, pero no primo"

                }

            } else {

                if (esPrimo(n)){

                    resultadoFinal = "El numero es positivo, impar y primo";

                } else {

                    resultadoFinal = "El numero es positivo, impar, pero no primo";

                }

            }

        }

    }

    return resultadoFinal;

}

const esPrimo = (n) => {

    for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
        }
    }

    return true;

}

export {analisisNumerico};