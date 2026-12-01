'use strict'

import { createElement } from "react";
import { incidenciasIniciales } from "../data/incidencias.js";

const listaPendientes = document.getElementById("listaPendientes");

const limpiarLista = (idLista) => {

    const lista = document.getElementById(idLista);
    if (lista===null){

        console.log("No existe la lista en el DOM");

    }

    while(lista.firstChild){
        lista.removeChild(lista.firstChild);
    }

    console.log(`La lista ${lista.getAttribute("id")}
     tenía ${lista.childNodes.length}
     nodos, de los cuales ${lista.children.length} eran elementos`);
    
}

const crearTarjeta = (incidencia=incidenciasIniciales[0]) => {

    //Creacion articulo/////////

    const articulo = document.createElement("article");
    const titulo = document.createElement("h3");
    const parrafo = document.createElement("p");

    const txtTitulo = document.createTextNode(incidencia.titulo);
    const txtParrafo = document.createTextNode(`Aula: ${incidencia.aula}
        - Equipo: ${incidencia.equipo} - Fecha: ${incidencia.fecha}`);

    titulo.appendChild(txtTitulo);
    parrafo.appendChild(txtParrafo);
    articulo.appendChild(titulo);
    articulo.appendChild(parrafo);

    articulo.classList.add("tarjeta-incidencia");
    articulo.setAttribute("id",incidencia.id);
    
    const lista = document.createElement("ul");
    if (incidencia.tareas){
        const fila = document.createElement("li");
        const txtTituloFila = document.createElement("Tareas:");
        fila.appendChild(txtTituloFila);
        lista.appendChild(fila);

        incidencia.tareas.forEach((n)=>{

            const fila = document.createElement("li");
            const txtTituloFila = document.createElement(n);
            const txtFila = document.createElement(n);
            

        })
    }

    ////////////////////////////



    //devuelve article

}