'use strict'

let contadorTareas = 0;

const pendientes = document.getElementById("pendientes");
const acabadas = document.getElementById("acabadas");
const botonAnadir = document.getElementById("anadir");
const botonMostrar = document.getElementById("mostrar")

const eliminarTarea = (tarea) => {

    document.getElementById(tarea).remove();

}

const acabarTarea = (idTarea) => {
    const tarea = document.getElementById(idTarea);
    acabadas.appendChild(tarea);
    tarea.querySelector(".botones").innerHTML = `
        <input type="button" value="Archivar" class="del" onclick="archivar('${tarea.id}')" />
        <input type="button" value="Volver" class="end" onclick="volverTarea('${tarea.id}')" />
        `;

}

const archivar = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    tarea.classList.add("oculto");

}

const volverTarea = (idTarea)=>{

    const tarea = document.getElementById(idTarea);
    pendientes.appendChild(tarea);
    tarea.querySelector(".botones").innerHTML = `
        <input type="button" value="Borrar" class="del" onclick="eliminarTarea('${tarea.id}')" />
        <input type="button" value="Acabar" class="end" onclick="acabarTarea('${tarea.id}')" />
        `;

}

const mostrarTareas = () => {

    const tareas = document.getElementsByClassName("tarea");
    for (let i=0;i<tareas.length;i++){

        if (tareas[i].classList.contains("oculto")) 
            tareas[i].classList.remove("oculto");

    }

}

const anadirTarea = () => {

    const texto = document.getElementById("texto1");

    if (texto.value===""){

        alert("Esta vacio fiera");
        return;
        
    }

    pendientes.insertAdjacentHTML("beforeend", `
        <div class="tarea" id="tarea${contadorTareas}">
            <p>${texto.value}</p>
            <p class="botones">
              <input type="button" value="Borrar" class="del" onclick="eliminarTarea('tarea${contadorTareas}')" />
              <input type="button" value="Acabar" class="end" onclick="acabarTarea('tarea${contadorTareas}')" />
            </p>
          </div>
        `)

    contadorTareas++;
}

botonAnadir.onclick = () => {anadirTarea()}
botonMostrar.onclick = () => {mostrarTareas()}