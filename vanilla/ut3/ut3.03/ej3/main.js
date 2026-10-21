"use strict";

import { discente } from "../ej2/main.js";
import { curso } from "../ej1/main.js";
import { recorredorDeObjetos } from "../ej1/biblioteca.js";

curso.matricular(discente);
curso.matricular(discente);
recorredorDeObjetos(curso);
console.log(curso);