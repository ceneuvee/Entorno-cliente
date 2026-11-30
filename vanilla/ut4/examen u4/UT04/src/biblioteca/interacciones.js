'use strict'

const conmutarFavorito = (eventoId) => {

    const evento = document.getElementById(eventoId);
    const botones = evento.getElementsByTagName("button");

    if (evento.classList.contains("evento-favorito")){

        evento.classList.remove("evento-favorito");
        botones[0].textContent = "Marcar favorito";

    } else {

        evento.classList.add("evento-favorito");
        botones[0].textContent = "Quitar favorito";

    }

}

const eliminarEvento = (eventoId) => {

    const evento = document.getElementById(`evento${eventoId}`);
    evento.classList.add("oculto");
    console.log(`Evento con ID=${eventoId} eliminado correctamente del DOM`);

}

export {conmutarFavorito, eliminarEvento};