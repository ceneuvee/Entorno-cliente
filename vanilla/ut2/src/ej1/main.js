"use strict";

import { calcularIMC } from "./biblioteca.js";

const masaM = 80; const masaJ = 90;
const alturaM = 80; const alturaJ = 190;

let mayorIMC = calcularIMC(masaM,alturaM) > calcularIMC(masaJ,alturaJ);

console.log(`¿Tiene Marcos un IMC mayor que el de Juan?: ${mayorIMC}`);