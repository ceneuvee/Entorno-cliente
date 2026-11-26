'use strict'

const pendientes = document.getElementById("pendientes");
const ocupadas = document.getElementById("acabadas");
let nTareas = 0;

export const borrarTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    tarea.remove();

}

export const volverTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    pendientes.appendChild(tarea);
    tarea.className = "tarea";
    tarea.querySelector(".botones").innerHTML = `
    <input type="button" value="Borrar" class="del" onclick="borrarTarea('${idTarea}')"/>
    <input type="button" value="Acabar" class="end" onclick="acabarTarea('${idTarea}')"/>
    `

}

export const acabarTarea = (idTarea) => {

    const tarea = document.getElementById(idTarea);
    ocupadas.appendChild(tarea);
    tarea.className = "acabada";
    tarea.querySelector(".botones").innerHTML = `
    <input type="button" value="Archivar" class="del" onclick="archivar('${idTarea}')" />
    <input type="button" value="Volver" class="end" onclick="volverTarea('${idTarea}')"/>
    `

}

export const anadirTarea = () => {

    const area = document.getElementById("area1");
    if (area.value===""){

        alert(`espabila`);
        return;

    }

    pendientes.insertAdjacentHTML("beforeend", `
        <div class="tarea" id="tarea${nTareas}">
            <p>${area.value}</p>
            <p class="botones">
              <input type="button" value="Borrar" class="del" onclick="borrarTarea('tarea${nTareas}')"/>
              <input type="button" value="Acabar" class="end" onclick="acabarTarea('tarea${nTareas}')"/>
            </p>
          </div>
        `)
    
    area.value="";
    nTareas++;

}

