"use strict";

import { recorredorDeObjetos } from "./biblioteca.js";

const curso = {

    curso: "aquí el nombre del curso",

    año: 2026,

    descripcion: "aquí la descripción del curso",

    alumnos: [],

    matricular : function(alumno){

      this.alumnos[this.alumnos.length] = alumno;

    }
  };

export {curso};