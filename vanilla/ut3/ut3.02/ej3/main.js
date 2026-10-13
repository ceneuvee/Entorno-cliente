"use strict";

import { pedirDNI,calcularLetraDNI } from "./biblioteca.js";

let numerosDNI = pedirDNI();

console.log(calcularLetraDNI(numerosDNI));