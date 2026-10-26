"use strict";

<<<<<<< HEAD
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
=======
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
>>>>>>> 3db3de839b805e091d0e525745380be9794e21b6
