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

const moverIncidencia = (idIncidencia, direccion) => {

    const incidencia = document.getElementById(idIncidencia);

        const padre = incidencia.parentNode;
        const hermanoA = incidencia.previousElementSibling;
        const hermanoP = incidencia.nextElementSibling;

        if (direccion==="arriba"){
            
            if (hermanoA===null){
                const mensajes = document.getElementById("zonaMensajes");
                mensajes.insertAdjacentHTML("beforeend",
                `Ese elemento ya es el primero`);
                return;
            }

            padre.insertBefore(incidencia, hermanoA);

        } else if (direccion==="abajo"){
            
            if (hermanoP==null){
                const mensajes = document.getElementById("zonaMensajes");
                mensajes.insertAdjacentHTML("beforeend",
                `Ese elemento ya es el último`);
                return
            }

            padre.insertBefore(hermanoP,incidencia);

            }

        }

export {conmutarEstado, archivarIncidencia, moverIncidencia};