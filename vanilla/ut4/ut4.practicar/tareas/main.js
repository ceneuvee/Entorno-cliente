'use strict'

import { anadirTarea, eliminarPrevio, mostrarTareas } from "./funciones.js";

const pendientes = document.getElementById("pendientes");
const acabadas = document.getElementById("acabadas");

eliminarPrevio();

const tareas = document.getElementById("tareas");
const botones = tareas.getElementsByTagName("input");

botones[0].addEventListener("click",()=>{anadirTarea()},false);
botones[1].addEventListener("click",()=>{mostrarTareas()},false);