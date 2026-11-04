"use strict";

const calcularFecha = () => {

    const fecha = new Date();

    console.log(`${fecha.getDate()}, de ${fecha.getMonth()+1} de ${fecha.getFullYear()}`);

}

export {calcularFecha};