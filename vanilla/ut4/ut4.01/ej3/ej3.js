'use strict'

import { toCani } from "../../../ut3/ut3.02/ej1/biblioteca.js";

import { quijoteFrases } from "./quijoteFrases.js"

setTimeout(()=>{

    let i = 0;

    if (i>=quijoteFrases.length) clearInterval(in1);

    const destino = document.getElementById("bodyTabla");
    let in1 = setInterval(()=>{

        destino.insertAdjacentHTML("beforeend",

                 `<tr>
                
                    <td>${quijoteFrases[i]}</td>

                    </tr>`

        )

        i++;

    },1000)

    setTimeout(()=>{

        const primeraCelda = document.getElementsByTagName("td")[2];
        primeraCelda.insertAdjacentHTML("afterend",

        `<td>${toCani(primeraCelda.textContent)}</td>`

    )

    },3000)


},2000)