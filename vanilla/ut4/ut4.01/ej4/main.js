'use strict'

export const insertAfter = (nuevoElemento, existenteElemento) => {

    existenteElemento.insertAdjacentHTML("afterend",

        `${nuevoElemento}`

    )

}

setTimeout(
    
    ()=>{

        const parrafo = document.getElementsByTagName("p")[0];
        const nuevoElemento = `<p>bruh</p>`;

        insertAfter(nuevoElemento, parrafo);

    }
    
    ,2000)