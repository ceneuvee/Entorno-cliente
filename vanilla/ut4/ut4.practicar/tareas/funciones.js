'use strict'

const pendientes = document.getElementById("pendientes");
const acabadas = document.getElementById("acabadas");
let contadorTareas = 0;

const eliminarPrevio = () => {

    while (pendientes.firstChild){
    pendientes.removeChild(pendientes.firstChild);
        }

    while (acabadas.firstChild){
    acabadas.removeChild(acabadas.firstChild);
        }

}

const mostrarTareas = () => {

    const tareas = document.getElementsByClassName("tarea");
    const arrayTareas = Array.from(tareas);
    arrayTareas.forEach((tarea)=>{

        tarea.classList.remove("oculto");

    })

}

const archivarTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    tarea.classList.add("oculto");

}

const borrarTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    tarea.remove();

}

const volverTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    pendientes.appendChild(tarea);
    tarea.classList.remove("acabada");

    //botones
    const botonera = tarea.getElementsByClassName("botones")[0];
    botonera.innerHTML = `
        <input type="button" value="Borrar" class="del" />
        <input type="button" value="Acabar" class="end" />
    `;

    const botones = botonera.getElementsByTagName("input");
    botones[0].addEventListener("click", ()=>{borrarTarea(idTarea)},false);
    botones[1].addEventListener("click", ()=>{acabarTarea(idTarea)},false);
}

const acabarTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    acabadas.appendChild(tarea);
    tarea.classList.add("acabada");

    //botones
    const botonera = tarea.getElementsByClassName("botones")[0];
    botonera.innerHTML = `
        <input type="button" value="Volver" class="del" />
        <input type="button" value="Archivar" class="end" />
    `;

    const botones = botonera.getElementsByTagName("input");
    botones[0].addEventListener("click", ()=>{volverTarea(idTarea)},false);
    botones[1].addEventListener("click", ()=>{archivarTarea(idTarea)},false);

    
}

const anadirTarea = () => {

    const area = document.getElementsByTagName("textarea")[0];

    const idTarea = `tarea${contadorTareas}`;

    if (area.value === ""){
        
        alert("espabila");
        return;

    }

    pendientes.insertAdjacentHTML("beforeend",`
        <div class="tarea" id="${idTarea}">
            <p>${area.value}</p>
            <p class="botones">
              <input type="button" value="Borrar" class="del" />
              <input type="button" value="Acabar" class="end" />
            </p>
          </div>
        `)

    //Botón borrar tarea
    const tarea = document.getElementById(idTarea);
    const botones = tarea.getElementsByTagName("input");
    botones[0].addEventListener("click", ()=>{borrarTarea(idTarea)},false);

    //Botón acabar tarea
    botones[1].addEventListener("click", ()=>{acabarTarea(idTarea)},false);

    area.value="";
    contadorTareas++;
}

export {anadirTarea, eliminarPrevio, mostrarTareas};