'use strict'

const contarParrafos = () => {

    const parrafos = document.getElementsByTagName("p");

    return parrafos.length;

}

const segundoParrafos = () => {

    const parrafos = document.getElementsByTagName("p");

    const arrayParrafos = Array.from(parrafos);

    return arrayParrafos[1].textContent;

}

const contarEnlaces = () => {

    const enlaces = document.getElementsByTagName("a");

    return enlaces.length;
    
}

const primerEnlace = () => {

    const enlaces = document.getElementsByTagName("a");

    const arrayEnlaces = Array.from(enlaces);

    return arrayEnlaces[0].getAttribute("href");

}

const ultimoEnlace = () => {

    const enlaces = document.getElementsByTagName("a");

    const arrayEnlaces = Array.from(enlaces);

    return arrayEnlaces[arrayEnlaces.length-2].getAttribute("href");

}

setTimeout(()=>{

    const destino = document.getElementById("info");
    destino.insertAdjacentHTML(

        "afterend",
        `<p>EL número de párrafos: ${contarParrafos()}</p></br>
         <p>Segundo párrafo: ${segundoParrafos()}</p></br>
         <p>Numero enlaces: ${contarEnlaces()}</p></br>
         <p>Enlace1: ${primerEnlace()}</p></br>
         <p>Enlace penultimo: ${ultimoEnlace()}</p></br>
        `

    )

},2000)