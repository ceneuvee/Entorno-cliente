"use strict";

import { usuarios } from "./usuarios.js";

const insertarUsuario = (usuario) => {

    if (typeof usuario === "object"){
        
        usuarios[usuarios.length] = usuario;

    } else {

        console.log(`bruh`);

    }
}

const mayoresDeEdad = () => {

     return usuarios.filter((n)=>{

        return n.preferencias.edad >= 18;

    })

}

const correoYahoo = () => {

     return usuarios.filter((n)=>{

        return n.contacto.correoelectronico
        .includes(`@yahoo.com`);

    })

}

const arrayMuchosFiltros = () => {

     return usuarios.filter((n)=>{

        return n.preferencias.tema === `claro` && 
        n.preferencias.edad >= 18 &&
        n.contacto.direccion.pais === `EspaÃ±a`;

    })

}

const usuariosFaltaUnDato = () => {

    return usuarios.map((v,i,a)=>{

        if (i>=1){

            i++;

        }

        usuarios[1] = {
            
            apellidos : `No indicado`

        }

    return usuarios;

     })
}


const anadirCodigo = (codigo) => {

    return usuarios.map((v,i,a)=>{

        if (i>=2){

            i++;

        }

        usuarios[2] = {
            
            codigo : codigo

        }

        return usuarios;

     })
}


export {insertarUsuario, anadirCodigo,
    arrayMuchosFiltros, correoYahoo
    ,mayoresDeEdad, usuariosFaltaUnDato
};