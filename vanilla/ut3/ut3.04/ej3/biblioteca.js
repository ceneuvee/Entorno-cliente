"use strict";

import { usuarios } from "./usuarios.js";

<<<<<<< HEAD
const insertarUsuario = (usuario) => {

    if (typeof usuario === "object"){
        
        usuarios[usuarios.length] = usuario;

    } else {

        console.log(`bruh`);

    }
}

const mayoresDeEdad = () => {

     return usuarios.filter((n)=>{
=======
export const anadirUsuario = (usuario) => {

    if (typeof usuario === "object" && usuario != null){

        return [...usuarios, usuario];

    } else {
        console.log(`xd`)

    }

}

export const mayores18 = (lista=usuarios) => {

    return lista.filter((n)=>{
>>>>>>> 3db3de839b805e091d0e525745380be9794e21b6

        return n.preferencias.edad >= 18;

    })

}

<<<<<<< HEAD
const correoYahoo = () => {

     return usuarios.filter((n)=>{

        return n.contacto.correoelectronico
        .includes(`@yahoo.com`);
=======
export const yahoo = (lista=usuarios) => {

    return lista.filter((n)=>{

        return n.contacto.correoelectronico.includes(`yahoo`);
>>>>>>> 3db3de839b805e091d0e525745380be9794e21b6

    })

}

<<<<<<< HEAD
const arrayMuchosFiltros = () => {

     return usuarios.filter((n)=>{

        return n.preferencias.tema === `claro` && 
        n.preferencias.edad >= 18 &&
=======
export const varios = (lista=usuarios) => {

    return lista.filter((n)=>{

        return n.preferencias.edad >= 18 &&
        n.preferencias.tema === `claro` &&
>>>>>>> 3db3de839b805e091d0e525745380be9794e21b6
        n.contacto.direccion.pais === `EspaÃ±a`;

    })

}

<<<<<<< HEAD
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
=======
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
>>>>>>> 3db3de839b805e091d0e525745380be9794e21b6
