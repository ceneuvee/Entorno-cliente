'use strict'

const imagenes = [
    `https://preview.redd.it/gimme-your-best-jojo-covers-from-all-parts-v0-r5430wb53wec1.jpeg?auto=webp&s=c86ca7196d5247921b330a2ba4a4c6554ee0c7f1`,
    `https://preview.redd.it/favorite-volume-cover-v0-r3cyes5nihfd1.jpeg?auto=webp&s=b50784d55588478187be8954c34053c02d14fa45`,
    `https://www.universal-comics.com/imagenes/poridentidad?identidad=7a72c70a-a849-4253-b21f-23f248e49bc0&ancho=&alto=`,
    `https://tienda.tomosygrapas.com/52499-large_default/jojo-s-bizarre-adventure-parte-vii-steel-ball-run-12-de-16.jpg`
];

const elemento = `<div><img src="${imagenes[0]}" alt="img" width="500px"></div>`;
document.body.insertAdjacentHTML("beforeend", elemento);

for (let i=0;i<imagenes.length;i++){

    setTimeout(()=>{

        document.getElementsByTagName("img")[0].setAttribute("src", `${imagenes[i]}`)

    },2000)

}