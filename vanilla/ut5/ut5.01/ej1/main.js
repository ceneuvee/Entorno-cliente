'use strict'
import { comenzarSaludos, pararSaludos } from "./funciones.js"

window.onload = () => {

    const botones = document.getElementsByTagName(`input`);
    botones[0].addEventListener("click",()=>{comenzarSaludos(document.body)},false);
    botones[1].addEventListener("click",pararSaludos,false);

}