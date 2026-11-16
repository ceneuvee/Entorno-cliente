'use strict'

setTimeout(()=>{

    recorrerSexo()

},2000);

const recorrerSexo = (padre=document.body) => {

    const elementos = padre.children;

    for (let index = 0; index < elementos.length; index++) {
        
        const texto = elementos[index].textContent;

        if (texto.includes(`sexo`)){

            elementos[index].textContent = `Contenido bloqueado`;
            elementos[index].classList.add(`sexo`);

        }
        
    }

}