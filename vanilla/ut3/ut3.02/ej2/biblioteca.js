"use strict";

const temporizador = (minutos, segundos) => {

    if ((!isNaN(minutos) && minutos>=0) && (!isNaN(segundos) && segundos >= 0 && segundos < 60)){

        //2 50 49 48 ... 1
        //if segundos === 0 => minutos -1 y segundos 59
        //2 00 => segundos > 0 y minutos > 0
        for (minutos,segundos;minutos >= 0;segundos--){

            if (segundos === 0 && minutos ===0){ 
                
                console.log(`${minutos} : ${segundos}`);
                break   
            }

            if (segundos === 0){ 
                
                console.log(`${minutos} : ${segundos}`);
                minutos--, segundos = 59;

            };

            console.log(`${minutos} : ${segundos}`);
                
        }

    } else {

        console.log(`espabila`);

    }
    
}

export {temporizador};