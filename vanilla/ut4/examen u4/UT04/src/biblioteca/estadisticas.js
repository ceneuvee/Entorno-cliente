'use strict'

import { eventosIniciales } from "../data/eventos.js"

const calcularYMostrarEstadisticas = (eventos=eventosIniciales)=>{

    let entradas = 0;
    let precioTotal = 0;

    eventos.forEach((n)=>{

        entradas += n.entradasDisponibles;
        precioTotal += n.precio;

    })

    const panel = document.getElementById("panelEstadisticas");
    panel.insertAdjacentHTML("beforeend",`
            <p>Numero eventos: ${eventos.length}</p>
            <p>Entras totales: ${entradas}</p>
            <p>Precio medio: ${precioTotal/eventos.length}€</p>
        `);

}

const auditarEventos = (eventos=eventosIniciales) => {

    const catalogo = document.getElementsByClassName("tarjeta-evento");
    let listaCatalogo = Array.from(catalogo);

    listaCatalogo.forEach((tarjeta,i,a)=>{
    
        //Crear parrafo error
        const error = document.createElement("p");
        const textoError = document.createTextNode("AGOTADO");
        error.appendChild(textoError);
        error.classList.add("alerta-error");

            if (eventos[i].entradasDisponibles===0){

                const botonera = tarjeta.querySelector("#botonera");
                botonera.replaceWith(error);

            } else if (eventos[i].entradasDisponibles<10 && eventos[i].entradasDisponibles>0){

                tarjeta.insertAdjacentHTML("beforeend", `
                        <span class="badge-aforo">¡Últimas 
                        plazas disponibles!</span>
                    `)

            }

    })

}

export {calcularYMostrarEstadisticas, auditarEventos}