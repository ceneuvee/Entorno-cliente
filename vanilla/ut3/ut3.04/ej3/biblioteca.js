'use strict'

import { usuarios } from "./usuarios.js"

export const anadirUsuario = (usuario) => {

    return [...usuarios, usuario];

}

export const faltaUnDato = () => {

    return usuarios.filter((v,i)=>{

        for (let propiedad in v){
            if (v[propiedad] === null || v[propiedad] === "" || v[propiedad] === undefined)
            return true;

        }

    })

}

export const anadirApellidos = () => {

    return usuarios.map((v,i)=>{

        return {...v, apellidos : `vlud`};

    })

}

export const anadirDireccion = (codigo) => {

    return usuarios.map((v,i)=>{

        return {...v, contacto: 
            {...v.contacto, direccion: 
                {...v.contacto.direccion, codigo : `0000`}
            }  
        };

    })

}