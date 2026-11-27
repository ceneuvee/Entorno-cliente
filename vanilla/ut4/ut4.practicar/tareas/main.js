'use strict'

import { anadirTarea, borrarTarea, acabarTarea, volverTarea } from "./funciones.js"

const botonAnadir = document.getElementById("botonAnadir");
const botonMostrar = document.getElementById("botonMostrar");

window.borrarTarea = borrarTarea;
window.acabarTarea = acabarTarea;
window.volverTarea = volverTarea;

botonAnadir.onclick = () =>{anadirTarea()};