'use strict'

window.onload = () => {

    const parrafo = document.createElement("p");

    document.body.addEventListener("mousemove",(e)=>{

        parrafo.textContent = `x: ${e.clientX} y: ${e.clientY}`;
        document.body.appendChild(parrafo);
    })

}