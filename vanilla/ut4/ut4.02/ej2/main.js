'use strict'

const crearTablas = (n) => {

    let acumulador = 1;
    let texto = "";

    for (let i=0;i<n;i++){

        let textoFila = `<tr>`

        for (let j=0;j<n;j++){

            textoFila += `<td class="primos">${acumulador}</td>`
            acumulador++;

        }

        textoFila += `</tr>`
        texto += `${textoFila}`

    }

    return texto;

}

const destino = document.body;
destino.insertAdjacentHTML("beforeend",

    `<table class="tabla">
    
        ${crearTablas(10)}

    </table>`

)

setTimeout(()=>{

    const celdas = document.getElementsByTagName("td");
    const arrayCeldas = Array.from(celdas);
    arrayCeldas.forEach((n)=>{

        if (esPrimo(Number(n.textContent))){

            n.classList.add(`primo`);

        }

    })

},2000)


const esPrimo = (n) => {

    if (n < 2) return false;

    for (let i = 2; i * i <= n; i++) {

        if (n % i === 0) return false;

    }

    return true;

}