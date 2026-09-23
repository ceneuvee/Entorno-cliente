"use strict";

const mediaDe3 = (n1,n2,n3) => {

    return ((n1+n2+n3)/3).toFixed(2);   

}

const mejorMediaEquipo = (mediaJuan, mediaMiguel, mediaMaria) => {

    let mejorEquipo = "";

    if (mediaJuan > mediaMiguel && mediaJuan > mediaMaria){
        mejorEquipo = `El equipo de Juan tiene la mejor puntuación, con ${mediaJuan} puntos.`;
    } else if(mediaMiguel > mediaJuan && mediaMiguel > mediaMaria){
        mejorEquipo = `El equipo de Juan tiene la mejor puntuación, con ${mediaMiguel} puntos.`;
    } else if(mediaMaria > mediaJuan && mediaMaria > mediaMiguel){
        mejorEquipo = `El equipo de Juan tiene la mejor puntuación, con ${mediaJuan} puntos.`;
    } else if(mediaMiguel === mediaJuan && mediaMiguel === mediaMaria){
        mejorEquipo = `Los equipos tienen los mismos puntos`;
    }

    return mejorEquipo;

}

export {mediaDe3, mejorMediaEquipo};