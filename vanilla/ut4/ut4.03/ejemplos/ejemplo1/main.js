'use strict'

import { registrarTicket, filtrarUrgentes } from "./biblioteca/funciones.js"

//eliminar #abiertos

const div = document.getElementsByTagName("div")[3];
div.remove()

const botonRegistrar = document.querySelector(".btn-registrar");
const botonFiltrar = document.querySelector(".btn-urgentes");

botonRegistrar.onclick = () => {registrarTicket()}
botonFiltrar.onclick = () => {filtrarUrgentes()}