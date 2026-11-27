'use strict'

const sexo = () => {

    const elementos = document.body.children;
    for (let i=0;i<elementos.length;i++){

        if (elementos[i].textContent.includes("sexo")){

            const texto = document.createTextNode("Contenido bloqueado");
            elementos[i].classList.add("sexo");
            elementos[i].textContent = "";
            elementos[i].appendChild(texto);


        }

    }

}

sexo()