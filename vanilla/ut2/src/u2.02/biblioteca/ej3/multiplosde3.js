'use strict'

const multiplosde3 = (n) => {

    if (!(isNaN(n))){

        if (n>0){

            for (let i=3;i<n;i++){

                if (i%3===0){
                    console.log(i);
                }

            }
            
        } else {
            console.log("no puede ser negativo");
        }

    } else {
        console.log("no es un numero");
    }

}

export {multiplosde3};