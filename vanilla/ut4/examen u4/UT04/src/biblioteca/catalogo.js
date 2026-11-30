'use strict'
import { eventosIniciales } from "../data/eventos.js";
import { conmutarFavorito, eliminarEvento } from "./interacciones.js";

const renderizarCatalogo = (arrayEventos=eventosIniciales, idContenedor) => {

    const contenedor = document.getElementById(idContenedor);
    if (!comprobador(arrayEventos,idContenedor)){

        if (arrayEventos.length===0){
            contenedor.insertAdjacentHTML("beforeend", 
                `<p>espabila</p>`)
        }

        return;

    }

    vaciarContenedor(contenedor);

    arrayEventos.forEach((evento)=>{

        contenedor.insertAdjacentHTML("beforeend", `
                <ul class="tarjeta-evento" id="evento${evento.id}">
                    <li>Nombre: ${evento.nombre}</li>
                    <li>Municipio: ${evento.municipio}</li>
                    <li>Recinto: ${evento.recinto}</li>
                    <li>Ctg: ${evento.categoria}</li>
                    <li>Fecha: ${evento.fecha}</li>
                    <li>${evento.precio!==0? `Precio ${evento.precio.toFixed(2)}€`:
                        "Entrada gratuita"}</li>
                    <div id="botonera">
                        <button>Marcar Favorito</button>
                        <button>Archivar/Eliminar</button>
                    </div>
                </ul>
            `)

            //Este nullis por que no funciona Juan Carlos?
            /*evento.destacado===true ?? 
            document.getElementById(`evento${numeroEventos}`).
            classList.add("destacado");*/

            const tarjeta = document.getElementById(`evento${evento.id}`);
            const botones = tarjeta.getElementsByTagName(`button`);
            botones[0].addEventListener("click", ()=>{conmutarFavorito(`evento${evento.id}`)});
            botones[1].addEventListener("click", ()=>{eliminarEvento(evento.id)});
            
            if (arrayEventos.length === 0){

                contenedor.insertAdjacentHTML("beforeend",`
                        No quedan mas eventos
                    `)

            }

            //anadir clase destacado
            if (evento.destacado) document.getElementById(`evento${evento.id}`).
            classList.add("destacado");


    });

}

const comprobador = (array, contenedor) => {

    return Array.isArray(array) && contenedor != null;

}

const vaciarContenedor = (contenedor) => {

    while (contenedor.firstChild){

        contenedor.removeChild(contenedor.firstChild);

    }

}

export {renderizarCatalogo};