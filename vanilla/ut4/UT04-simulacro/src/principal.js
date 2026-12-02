"use strict";

// Fichero principal: solo importaciones y llamadas (sin definiciones).
import { pintarTablero, mostrarArchivadas } from "./biblioteca/tablero.js";
import { incidenciasIniciales } from "./data/incidencias.js";

const botonera = document.getElementById("botoneraAcciones");
const botones = botonera.getElementsByTagName("button");

botones[0].addEventListener("click", ()=>{pintarTablero(incidenciasIniciales),false})