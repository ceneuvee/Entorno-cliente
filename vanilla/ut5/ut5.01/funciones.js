'use strict'

let in1 = null;

const saludar = (elemento) => {

    elemento.insertAdjacentHTML(`beforeend`,`<h1>bruhhhh</h1>`);

}

const comenzarSaludos = (elemento) => {

    in1 = setInterval(()=>{saludar(elemento)},2000)

}

const pararSaludos = () => {

    clearInterval(in1);
    in1 = null;

}

export {saludar,comenzarSaludos, pararSaludos};