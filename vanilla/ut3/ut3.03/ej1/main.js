"use strict";

import { recorredorDeObjetos } from "./biblioteca.js";

const curso = {

    curso: "aquí el nombre del curso",

    año: 2026,

    descripcion: "aquí la descripción del curso",

    alumnos: [1,2,3], // array vacío con los alumnos del curso.

  };

recorredorDeObjetos(curso);