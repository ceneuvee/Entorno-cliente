'use strict'

let color = "white";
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
tabla.classList.add("tabla")

tabla.addEventListener(`mouseover`,(e)=>{

    if (e.target === "td"){

        tabla.getElementsByTagName("td");

    }

})