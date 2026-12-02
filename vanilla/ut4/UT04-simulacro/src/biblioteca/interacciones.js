'use strict'

const listaPendientes = document.getElementById("listaPendientes");
const listaResueltas = document.getElementById("listaResueltas");

const conmutarEstado = (idIncidencia) => {

    const incidencia = document.getElementById(idIncidencia);
    incidencia.classList.toggle("resuelta");
    if (incidencia.parentElement === listaPendientes)
    {
        listaResueltas.insertAdjacentElement("beforeend", incidencia);
        const boton = incidencia.getElementsByTagName("button")[0];
        boton.textContent = "Reabrir";
    } else if (incidencia.parentElement === listaResueltas) {
        listaPendientes.insertAdjacentElement("beforeend", incidencia);
        const boton = incidencia.getElementsByTagName("button")[0];
        boton.textContent = "Resolver";
    }

}

const archivarIncidencia = (idIncidencia) => {

    const incidencia = document.getElementById(idIncidencia);
    incidencia.classList.add("oculto");
    console.log(`Incidencia con ID=${idIncidencia} archivada`);

}