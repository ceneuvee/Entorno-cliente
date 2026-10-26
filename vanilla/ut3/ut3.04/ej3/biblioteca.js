"use strict";

import { usuarios } from "./usuarios.js";

export const anadirUsuario = (usuario) => {

    if (typeof usuario === "object" && usuario != null){

        return [...usuarios, usuario];

    } else {
        console.log(`xd`)

    }

}

export const mayores18 = (lista=usuarios) => {

    return lista.filter((n)=>{

        return n.preferencias.edad >= 18;

    })

}

export const yahoo = (lista=usuarios) => {

    return lista.filter((n)=>{

        return n.contacto.correoelectronico.includes(`yahoo`);

    })

}

export const varios = (lista=usuarios) => {

    return lista.filter((n)=>{

        return n.preferencias.edad >= 18 &&
        n.preferencias.tema === `claro` &&
        n.contacto.direccion.pais === `EspaÃ±a`;

    })

}

export const faltaUno = (lista=usuarios) => {

    return lista.filter((n)=>{

        for (let propiedad in n){

            return n[propiedad] === undefined ||
             n[propiedad] == null ||
             n[propiedad] == "";

        }

    })

}

export const anadirClaseApellidos = () => {

    return usuarios.map((v)=>{

        return {

            ...v,
            apellidos : `No indicado`

        };

    })

}

export const anadirClaseCodigo = () => {

    return usuarios.map((v)=>{

        return {

            ...v,
            contacto : {

                ...v.contacto,
                direccion : {

                    ...v.contacto.direccion,
                    codigo : `0000`

                }

            }

        }

    })

}