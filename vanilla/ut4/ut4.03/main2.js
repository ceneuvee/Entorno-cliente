'use strict'

const botonAnadir = document.getElementById("botonAnadir");
const botonMostrar = document.getElementById("botonMostrar");
const pendientes = document.getElementById("pendientes");
const acabadas = document.getElementById("acabadas");
let contadorTareas = 0;

const borrarTarea = (idTarea) => {

    document.getElementById(idTarea).remove();

}

const archivarTarea = (idTarea) => {

    document.getElementById(idTarea).classList.add("oculto");

}

const volverTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    tarea.className = "tarea";
    tarea.querySelector(".botones").innerHTML = `
        <input type="button" value="Borrar" class="del" onclick="borrarTarea('${idTarea}')" />
        <input type="button" value="Acabar" class="end" onclick="acabarTarea('${idTarea}')" />
        `;
    pendientes.appendChild(tarea);

}

const acabarTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    tarea.className = "acabada";
    tarea.querySelector(".botones").innerHTML = `
        <input type="button" value="Archivar" class="del" onclick="archivarTarea('${idTarea}')" />
        <input type="button" value="Volver" class="end" onclick="volverTarea('${idTarea}')" />
        `;
    acabadas.appendChild(tarea);

}

const anadirTarea = () => {

    const area1 = document.getElementById("area1");

    if (area1.value === ""){

        alert("espabila");
        return;

    }

    pendientes.insertAdjacentHTML("beforeend",`
        <div class="tarea" id="tarea${contadorTareas}">
            <p>${area1.value}</p>
            <p class="botones">
              <input type="button" value="Borrar" class="del" onclick="borrarTarea('tarea${contadorTareas}')" />
              <input type="button" value="Acabar" class="end" onclick="acabarTarea('tarea${contadorTareas}')" />
            </p>
          </div>
        `);

    contadorTareas++;

}

const mostrarTareas = () => {

    const tareas = document.querySelectorAll(".oculto");
    for (let i=0;i<tareas.length;i++){

        tareas[i].classList.remove("oculto");

    }

}

botonAnadir.onclick = ()=> {anadirTarea()};
botonMostrar.onclick = ()=> {mostrarTareas()};
