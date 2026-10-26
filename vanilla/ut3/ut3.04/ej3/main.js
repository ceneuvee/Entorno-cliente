"use strict";

import { usuarios } from "./usuarios.js";
import * as funcionesUsuarios from "./biblioteca.js";

let usuario = {
    nombre: undefined,
    preferencias: { tema: "claro", idioma: "espaÃ±ol", edad: 25 },
    contacto: {
      direccion: {
        calle: "Calle falsa, 666",
        localidad: "Elda",
        pais: "EspaÃ±a",
      },
      correoelectronico: "correofalso@yahoo.com",
      telefono: "123456789",
    },
  }

funcionesUsuarios.insertarUsuario(usuario);
console.log(usuarios);
console.log(funcionesUsuarios.
    mayoresDeEdad(usuarios));
console.log(funcionesUsuarios.
    arrayMuchosFiltros(usuarios));
console.log(funcionesUsuarios.
    correoYahoo(usuarios));
console.log(funcionesUsuarios.
    usuariosFaltaUnDato(usuarios));