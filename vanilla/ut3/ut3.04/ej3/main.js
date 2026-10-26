"use strict";

import { usuarios } from "./usuarios";
import * as funcionesUsuarios from "./biblioteca.js";

let user = {
    nombre: "Marta",
    preferencias: { tema: "claro", idioma: "catalÃ¡n", edad: 15 },
    contacto: {
      direccion: {
        calle: "Calle tambiÃ©n falsa, 123",
        localidad: "Andorra la Vella",
        pais: "Andorra",
      },
      correoelectronico: "correoandorrano@gmail.com",
      telefono: "",
    },
  }

let a = funcionesUsuarios.anadirUsuario(user)
console.table(a);

let apellidos = funcionesUsuarios.anadirClaseApellidos();
console.table(apellidos);

let codigo = funcionesUsuarios.anadirClaseCodigo();
console.table(codigo);