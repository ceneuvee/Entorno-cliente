'use strict'

const cambiarColor = () => {

    const nAleatorio = () => {

        return Math.floor(Math.random()*256);

    }

    document.body.setAttribute('style',`background-color: 
        rgb(${nAleatorio()},${nAleatorio()},${nAleatorio()})`)

}

const boton = document.getElementsByTagName(`input`)[0];
boton.addEventListener(`dblclick`, cambiarColor, false);