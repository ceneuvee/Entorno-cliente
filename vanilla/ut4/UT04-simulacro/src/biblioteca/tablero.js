'use strict'

import { incidenciasIniciales } from "../data/incidencias.js";
import { archivarIncidencia, conmutarEstado, moverIncidencia } from "./interacciones.js";

const listaPendientes = document.getElementById("listaPendientes");
const listaResueltas = document.getElementById("listaResueltas");

const mostrarArchivadas = () => {

    const tarjetas = Array.from(document.getElementsByClassName("tarjeta-incidencia"));
    tarjetas.forEach((n)=>{

        n.classList.remove("oculto");

    })

}

const limpiarLista = (idLista) => {

    const lista = document.getElementById(idLista);
    if (lista===null){

        console.log("No existe la lista en el DOM");
        return;

    }

    console.log(`La lista ${lista.getAttribute("id")}
    tenía ${lista.childNodes.length}
    nodos, de los cuales ${lista.children.length} eran elementos`);

    while(lista.firstChild){
        lista.removeChild(lista.firstChild);
    }
    
}

const crearTarjeta = (incidencia) => {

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
    
    articulo.appendChild(crearListaUl(incidencia.tareas));

    if (incidencia.prioridad==="alta"){
        articulo.classList.add(`prioridad-alta`);
    } else if (incidencia.prioridad==="media"){
        articulo.classList.add(`prioridad-media`);
    } else if (incidencia.prioridad==="baja"){
        articulo.classList.add(`prioridad-baja`);
    }

    const botonera = document.createElement("div");
    botonera.classList.add("botonera-tarjeta");

    const resolver = document.createElement("button");
    if (incidencia.estado==="resuelta"){
        articulo.classList.add("resuelta");
        resolver.textContent = "Reabrir"
    } else {
        resolver.textContent = "Resolver"
    }

    const archivar = document.createElement("button");
    archivar.textContent = "Archivar";
    const arriba = document.createElement("button");
    arriba.textContent = "▲";
    const abajo = document.createElement("button");
    abajo.textContent = "▼";
    const duplicar = document.createElement("button");
    duplicar.textContent = "Duplicar";

    botonera.appendChild(resolver);
    botonera.appendChild(archivar);
    botonera.appendChild(arriba);
    botonera.appendChild(abajo);
    botonera.appendChild(duplicar);

    articulo.appendChild(botonera);

    /////////////Eventos de los botones///////////////

    botonera.addEventListener("click", (evento)=>{
        if (evento.target === resolver){
            conmutarEstado(incidencia.id);
        } else if (evento.target === archivar){
            archivarIncidencia(incidencia.id);
        } else if (evento.target === arriba){
            moverIncidencia(incidencia.id, "arriba");
        } else if (evento.target === abajo){
            moverIncidencia(incidencia.id, "abajo");
        }
    },false);

    //devuelve article

    return articulo;

}

//array de articles
const pintarTablero = (arrayIncidencias=incidenciasIniciales) => {

    if (!Array.isArray(arrayIncidencias)){
        
        return;
    }

    if (!arrayIncidencias.length){
        const tablero = document.getElementById("zonaMensajes");
        tablero.insertAdjacentHTML("beforeend", `<p class="mensaje-aviso">El array esta vacio</p>`);
        return;
    }

    limpiarLista("listaPendientes");
    limpiarLista("listaResueltas");

    arrayIncidencias.forEach((n)=>{

        if (n.estado==="resuelta"){
            listaResueltas.appendChild(crearTarjeta(n));
        } else if (n.estado==="pendiente"){
            listaPendientes.appendChild(crearTarjeta(n));
        }
    })

}

const crearListaUl = (array) => {
    const lista = document.createElement("ul");
    if (array.length){
        const fila = document.createElement("li");
        const txtTituloFila = document.createTextNode("Tareas:");
        fila.appendChild(txtTituloFila);
        lista.appendChild(fila);

        array.forEach((n)=>{

            const fila2 = document.createElement("li");
            const txtTituloFila = document.createTextNode(n)
            fila2.appendChild(txtTituloFila);
            lista.appendChild(fila2);

        })

    } else {

        const p = document.createElement("p");
        const txt = document.createTextNode("Sin tareas asignadas");
        p.appendChild(txt);
        return p;

    }

    return lista;

}

export {pintarTablero, mostrarArchivadas};