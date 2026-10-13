"use strict";

import { calcularCantidadesFinales, calcularPropinas } from "./biblioteca.js";

let valorFacturas = [124, 48, 268];
let propinas = calcularPropinas(valorFacturas);
let cantidadesFinales = calcularCantidadesFinales(propinas,valorFacturas);

//usar función propinas

console.log(cantidadesFinales);