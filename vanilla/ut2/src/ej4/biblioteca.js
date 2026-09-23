"use strict";

const facturas = (nombreProducto, precio, impuesto) => {

    let resultadoFinal = "";

    if (isNaN(precio) || isNaN(impuesto)){

        resultadoFinal = "error";

    } else {

        resultadoFinal = `${nombreProducto}, tiene el precio final de ${(precio*impuesto)/100}`;

    }

    return resultadoFinal;

}

export {facturas};