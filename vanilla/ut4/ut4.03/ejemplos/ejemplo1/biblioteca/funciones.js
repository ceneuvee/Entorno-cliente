'use strict'

const borrarTicket = (ticket) => {
    ticket.parentNode.removeChild(ticket);
}

const resolverTicket = (ticket) => {
    const divs = ticket.parentNode.nextElementSibling;
    divs.appendChild(ticket);
    ticket.classList.add("resuelto");
    const nodosBloque = ticket.childNodes;
    nodosBloque[4].remove();
}

const urgente = (ticket) => {

    ticket.classList.toggle("urgente");
    let id = crypto.randomUUID();

}

const filtrarUrgentes = () => {

    const tablero = document.getElementById("tablero");
    const divs = tablero.getElementsByClassName("ticket");
    for (let i=0;i<divs.length;i++){

        if (!divs[i].classList.contains("urgente")){

            divs[i].classList.toggle("oculto");

        }

    }

}

const registrarTicket = () => {
    const titulo = document.getElementsByTagName("input")[0];
    const parrafo = document.getElementsByTagName("textarea")[0];
    const divs = document.getElementsByTagName("div");

    if (titulo.value === "" || parrafo.value === ""){

        alert("espabila");
        return;

    }

    //creacion bloque

    const elementoBloque = document.
    createElement("div");
    elementoBloque.className = "ticket";

    const elementoTitulo = document.
    createElement("h3");
    const textoTitulo = document.
    createTextNode(titulo.value);

    elementoTitulo.appendChild(textoTitulo)

    const elementoParrafo = document.
    createElement("p");
    const textoParrafo = document.
    createTextNode(parrafo.value);

    elementoParrafo.appendChild(textoParrafo);

    elementoBloque.appendChild(elementoTitulo)
    elementoBloque.appendChild(elementoParrafo);

    divs[2].appendChild(elementoBloque);

    //creacion botones

    const botonCancelar = document.createElement("input");
    botonCancelar.setAttribute("type", "button");
    botonCancelar.setAttribute("value", "Cancelar");
    elementoBloque.appendChild(botonCancelar);
    botonCancelar.onclick = () => {
        borrarTicket(elementoBloque);
    }

    const botonResolver = document.createElement("input");
    botonResolver.setAttribute("type", "button");
    botonResolver.setAttribute("value", "Resolver");
    elementoBloque.appendChild(botonResolver);
    botonResolver.onclick = () => {
        resolverTicket(elementoBloque);
    }

    const botonUrgente = document.createElement("input");
    botonUrgente.setAttribute("type", "button");
    botonUrgente.setAttribute("value", "Urgente");
    elementoBloque.appendChild(botonUrgente);
    botonUrgente.onclick = () => {
        urgente(elementoBloque);
    }
}

export {registrarTicket, filtrarUrgentes};