'use strict'

const imagenes = [
    `https://preview.redd.it/gimme-your-best-jojo-covers-from-all-parts-v0-r5430wb53wec1.jpeg?auto=webp&s=c86ca7196d5247921b330a2ba4a4c6554ee0c7f1`,
    `https://preview.redd.it/favorite-volume-cover-v0-r3cyes5nihfd1.jpeg?auto=webp&s=b50784d55588478187be8954c34053c02d14fa45`,
    `https://www.universal-comics.com/imagenes/poridentidad?identidad=7a72c70a-a849-4253-b21f-23f248e49bc0&ancho=&alto=`,
    `https://tienda.tomosygrapas.com/52499-large_default/jojo-s-bizarre-adventure-parte-vii-steel-ball-run-12-de-16.jpg`
];

let i=0;
const srcImagen = document.getElementsByTagName(`img`)[0];

const cambiarImagenes = () =>{

    setInterval(()=>{

    srcImagen.setAttribute(`src`, `${imagenes[i]}`);
    srcImagen.setAttribute(`width`, `500px`);
    srcImagen.setAttribute(`heigth`, `600px`);
    
    let opacidad=0;

    let in1 = setInterval(()=>{

        opacidad+=0.1;
        srcImagen.style.opacity = opacidad;
        if (opacidad>=1) clearInterval(in1);

    },50)

    i++;

    if (i===imagenes.length)i=0;

    },2000)

}

setTimeout(cambiarImagenes,2000);