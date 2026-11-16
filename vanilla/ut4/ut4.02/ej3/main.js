'use strict'

const cambiarEstilo = () => {

    const parrafos = document.getElementsByTagName("p");
    parrafos[Math.floor(Math.random()*parrafos.length-1)].setAttribute(
        `style`,`background-color:
         rgb(${aleatorio()},${aleatorio()}, ${aleatorio()})`)

}

setInterval(()=>{

    cambiarEstilo();

},1000)

const aleatorio = () => {

    return Math.floor(Math.random()*999);

}