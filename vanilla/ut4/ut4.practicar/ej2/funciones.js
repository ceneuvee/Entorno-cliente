'use strict'

const crearTabla = () => {

    const tabla = document.createElement("table");
    let numero = 0;

    for (let i=0;i<10;i++){

        const fila = document.createElement("tr");

        for (let j=0;j<10;j++){

            const texto = document.createTextNode(`${numero}`);
            const celda = document.createElement(`td`);
            celda.appendChild(texto);
            fila.appendChild(celda);
            numero++;

        }

        tabla.appendChild(fila);
        document.body.appendChild(tabla);

    }

    tabla.classList.add(`tabla`);

}

const recorrerTabla = () => {

    const celdas = document.getElementsByTagName("td");
    for (let i=0;i<celdas.length;i++){

        if (esPrimo(Number(celdas[i].textContent))){

            celdas[i].classList.add("primo");

        }

    }

}

const esPrimo = (n) => {

    if (n < 2) return false;

    for (let i = 2; i * i <= n; i++) {

        if (n % i === 0) return false;

    }

    return true;

}

export {crearTabla, recorrerTabla};