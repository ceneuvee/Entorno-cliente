"use strict";

const dosNumeros = (nIteraciones, numero)=>{

    for (let i=0;i<nIteraciones;i++){
        
        console.log(numero*=2);

    }

}

export {dosNumeros};