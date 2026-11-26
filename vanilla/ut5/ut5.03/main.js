'use strict'

let color = "white";
let pintando = false;

const divColores = document.getElementById("colores");
divColores.addEventListener("change",(e)=>{

    if (e.target.type === "radio"){

        color = e.target.value;
        console.log(color);

    }

},false)

let tabla = document.createElement(`table`);
for (let i=0;i<100;i++){

    let fila = document.createElement(`tr`);
    for (let j=0;j<100;j++){

        let celda = document.createElement(`td`);
        fila.appendChild(celda);

    }

    tabla.appendChild(fila);

}

document.body.appendChild(tabla);
tabla.classList.add("tabla");

tabla.addEventListener(`mousedown`, (e)=>{

    pintando=true;

})

tabla.addEventListener(`mouseup`, (e)=>{

    pintando=false;

})

tabla.addEventListener(`mouseover`,(e)=>{
    if (e.target.tagName === "TD" && pintando){

        e.target.style.backgroundColor = color;

    }

},false);

const btnBorrar = document.getElementById(`botonBorrar`);

btnBorrar.addEventListener(`click`,(e)=>{

    if (e.target.tagName === "p" ||
         e.target.tagName === "DIV"){

        const celdas = document.getElementsByTagName("td");
        Array.from(celdas).forEach((n)=>{

            n.style.backgroundColor = "white";

        })

    }

})

console.log(btnBorrar);