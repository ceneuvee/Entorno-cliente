'use strict'

document.body.insertAdjacentHTML("beforeend", `
    <p>xd</p>
    <p>xd</p>
    <p>xd</p>
    <p>xd</p>
    <p>xd</p>
    `)

const ps = document.getElementsByTagName(`p`);

const al = () => {

    return Math.floor(Math.random()*255);

}

setInterval(()=>{

    ps[Math.floor(Math.random()*5)].setAttribute("style", `color: rgb(${al()} ${al()} ${al()})`);

},1);