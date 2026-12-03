"use strict";

// Fichero principal: solo importaciones y llamadas (sin definiciones).
import { pintarTablero, mostrarArchivadas } from "./biblioteca/tablero.js";
import { incidenciasIniciales } from "./data/incidencias.js";

const botonera = document.getElementById("botoneraAcciones");
const botones = botonera.getElementsByTagName("button");

botonera.addEventListener("click", 
    (evento)=>{
        if (evento.target===botones[0]){
            pintarTablero(incidenciasIniciales);
        } else if (evento.target===botones[1]){
            mostrarArchivadas();
        }
    },false);