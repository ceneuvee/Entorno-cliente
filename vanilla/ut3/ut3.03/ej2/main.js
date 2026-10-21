"use strict";

const discente = {

    id: 1,
    nombre: `xd`,
    apellidos: `vlud`,
    aficiones: [`futbol`, `gym`],
    notas : {

        primera : 7,
        segunda : 9,
        tercera : 6

    },
    calcularMedia : function(){

        return (this.notas.primera+
            this.notas.segunda+
            this.notas.tercera)/3;

    },
    imprimirAficiones : function(){
        return this.aficiones.map((n)=>{

            return n;

        })

    },
    informeCompleto : function(){

        console.log(`
            Id: ${this.id} 
            Nombre: ${this.nombre} 
            Apellidos: ${this.apellidos} 
            Aficiones: ${this.imprimirAficiones()}
            MediaNotas: ${this.calcularMedia().toFixed(2)}
            `);

    } 
}

discente.informeCompleto();
export {discente};