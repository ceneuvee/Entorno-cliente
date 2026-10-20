"use strict";

const calcularFecha = () => {

    let fecha = new Date();

    let dia = fecha.getDate();
    let mes = fecha.getMonth();
    let ano = fecha.getFullYear();
    let hora = fecha.getHours();

    return `${dia} de ${mes+1} de ${ano}`;

}

export {calcularFecha};