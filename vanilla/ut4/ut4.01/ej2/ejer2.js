'use strict'

setTimeout(()=>{


    const destino = document.getElementById("lista");
    setInterval(()=>{

        destino.insertAdjacentHTML("afterend",

            `<li>${generarNAleatorio()}</li>`

        )

    },2000)

},2000)

const generarNAleatorio = () =>{

    return (Math.floor(Math.random()*1000)+1)

}