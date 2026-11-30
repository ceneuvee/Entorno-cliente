"use strict";

import { eventosIniciales } from "./data/eventos.js";
import { renderizarCatalogo } from "./biblioteca/catalogo.js";
import { calcularYMostrarEstadisticas, auditarEventos } from "./biblioteca/estadisticas.js";

// Fichero principal: solo importaciones y llamadas (sin definiciones).

const botonera = document.getElementById("botoneraAcciones");
const botones = botonera.getElementsByTagName("button");

calcularYMostrarEstadisticas();

botones[0].addEventListener("click", 
    ()=>{renderizarCatalogo(eventosIniciales,"catalogoEventos")},false);

botones[2].addEventListener("click",
    ()=>{auditarEventos(eventosIniciales)},false);