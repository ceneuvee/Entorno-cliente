"use strict";

import { pedirDNI } from "../ej3/biblioteca.js";
import { arrayDNICompleto, calcularListaDNI, obtenerLetras, imprimirDNI } from "./biblioteca.js";

let listaDNINumero = pedirDNI();

let listaDNIs = arrayDNICompleto(listaDNINumero, obtenerLetras());

imprimirDNI(calcularListaDNI(listaDNIs));