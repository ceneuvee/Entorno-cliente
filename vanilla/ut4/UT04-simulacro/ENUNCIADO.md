# Simulacro UT04: Document Object Model — TallerFix DAW

**RA4.** Modifica la estructura y el aspecto de una página web, interactuando con el DOM mediante scripts.
**Duración:** 2 horas. **Puntuación:** 100 puntos.

## Instrucciones

- **No se puede modificar `index.html`** de forma estática (ni añadir ids, ni clases, ni atributos). Solo se puede tocar `estilos.css` cuando el enunciado lo pida.
- Crea los ficheros `.js` que estimes oportunos dentro de `src/biblioteca/`.
- `"use strict"` en todos los ficheros `.js`.
- Código organizado en módulos: **no puede haber definiciones en `principal.js`**, solo importaciones y llamadas.
- lowerCamelCase, nombres significativos y comentarios (JSDoc en cada función).
- Arrays: spread y métodos de array vistos en clase (**nada de `for` clásico**). Desestructuración al leer objetos.
- Toda la información por consola con **template literals**.
- Todos los cambios de estilo con **clases CSS** (`classList`), nunca con `style`.
- Eventos con `addEventListener`.
- Los avisos al usuario se muestran **en el DOM**, dentro de `#zonaMensajes`, usando las clases `mensaje-aviso` o `mensaje-error`. Cada aviso nuevo sustituye al anterior.
- Entrega: ZIP con `src`, `package.json` e `index.html`.

## Enunciado

El taller de informática del instituto, **TallerFix DAW**, quiere un tablero para gestionar las incidencias de los equipos. Los datos están en `src/data/incidencias.js`.

---

### Ejercicio 1. Limpieza y pintado del tablero — `src/biblioteca/tablero.js` (30 puntos)

**1.1 `limpiarLista(idLista)`** (8 puntos)
- Si la lista no existe en el DOM, muestra un error descriptivo por consola y termina.
- Elimina **todos los nodos hijos** de la lista (tarjetas, textos sueltos, comentarios y espacios) usando **obligatoriamente** `firstChild` y `removeChild()`. Prohibido `innerHTML`.
- Antes de borrar, muestra por consola: `La lista X tenía N nodos, de los cuales M eran elementos.`

**1.2 `crearTarjeta(incidencia)`** (14 puntos)
Recibe un objeto incidencia y **devuelve** un elemento `<article>` con la clase `tarjeta-incidencia`. En este ejercicio está **prohibido usar `innerHTML` e `insertAdjacentHTML`**: todo se crea con `createElement`, `createTextNode` y `appendChild`.
- Guarda el id de la incidencia en un atributo `data-id`.
- Un `<h3>` con el título.
- Un párrafo: `Aula: X · Equipo: Y · Fecha: Z`.
- Una lista `<ul>` con las tareas. Si no tiene tareas, en su lugar un párrafo con el texto `Sin tareas asignadas`.
- Añade la clase `prioridad-alta`, `prioridad-media` o `prioridad-baja` según su prioridad.
- Si su estado es `resuelta`, añade también la clase `resuelta`.
- Un `<div>` con la clase `botonera-tarjeta` que contenga, **en este orden**, los botones: `Resolver` (o `Reabrir` si ya está resuelta), `Archivar`, `▲`, `▼` y `Duplicar`.

**1.3 `pintarTablero(arrayIncidencias)`** (8 puntos)
- Comprueba que es un array válido. Si está vacío, muestra un aviso en el DOM.
- Limpia las dos listas con `limpiarLista`.
- Coloca cada tarjeta en `#listaPendientes` o `#listaResueltas` según su estado.
- Al terminar, actualiza el panel de resumen (Ejercicio 4).
- Vinculada al botón **Cargar Incidencias**.

---

### Ejercicio 2. Gestor de incidencias — `src/biblioteca/interacciones.js` (35 puntos)

Todas estas funciones reciben como parámetro **el id de la incidencia** (un número).

**2.1 `conmutarEstado(idIncidencia)`** (10 puntos)
- Si la tarjeta está en Pendientes, **muévela** al final de Resueltas, añádele la clase `resuelta` y cambia el texto de su primer botón a `Reabrir`.
- Si está en Resueltas, devuélvela al final de Pendientes con el formato y el texto originales (`Resolver`).
- Para saber en qué lista está, usa la propiedad `parentElement` de la tarjeta.

**2.2 `archivarIncidencia(idIncidencia)`** (5 puntos)
- La tarjeta desaparece de la vista **pero no se elimina del DOM**. Crea en `estilos.css` la clase adecuada.
- Mensaje por consola: `Incidencia con ID=X archivada.`
- El botón **Mostrar Archivadas** vuelve a mostrar todas las tarjetas archivadas e indica en el DOM cuántas se han recuperado. Si no había ninguna, avisa al usuario.

**2.3 `moverIncidencia(idIncidencia, direccion)`** (12 puntos)
Los botones `▲` y `▼` mueven la tarjeta una posición arriba o abajo **dentro de su misma lista**.
- Usa obligatoriamente `previousElementSibling`, `nextElementSibling` e `insertBefore`.
- Si la tarjeta ya es la primera (al subir) o la última (al bajar), no hace nada y avisa al usuario en el DOM.

**2.4 `duplicarIncidencia(idIncidencia)`** (8 puntos)
- Crea una copia de la tarjeta con `cloneNode(true)` y colócala **justo después** de la original.
- La copia debe tener un `data-id` nuevo (el mayor id que exista en el tablero + 1) y, al final de su `<h3>`, una etiqueta `<span>` con la clase `etiqueta-copia` y el texto `COPIA`.
- Todos los botones de la copia deben funcionar. (Pista: piensa qué copia y qué no copia `cloneNode`.)

---

### Ejercicio 3. Nueva incidencia — `src/biblioteca/formulario.js` (15 puntos)

**`anadirIncidencia()`**, vinculada al botón **Añadir Incidencia**.
- Lee el texto del `<input>` y la prioridad del `<select>` (recuerda que no tienen id).
- Si el texto está vacío o solo tiene espacios, avisa al usuario en el DOM y no añade nada.
- Crea la incidencia con: id nuevo (mayor id del tablero + 1), aula `Sin asignar`, equipo `Sin asignar`, fecha de hoy en formato `AAAA-MM-DD`, estado `pendiente` y sin tareas.
- Reutiliza `crearTarjeta` y colócala **la primera** de Pendientes (usa `firstElementChild`).
- Vacía el `<input>` tras añadirla y actualiza el resumen.

---

### Ejercicio 4. Resumen y análisis de nodos — `src/biblioteca/resumen.js` (20 puntos)

**4.1 `actualizarResumen()`** (8 puntos)
En `#panelResumen` muestra tres párrafos, contando **solo las tarjetas visibles** (no archivadas): número de pendientes, número de resueltas y número de pendientes con prioridad alta. Se ejecuta al inicio y después de **cada** cambio en el tablero.

**4.2 `analizarNodos(idLista)`** (12 puntos)
Vinculada al botón **Analizar Nodos**, se ejecuta para las dos listas y muestra por consola, bien formateado:
- Número de nodos hijos (`childNodes`) y número de elementos hijos (`children`).
- Cuántos de esos nodos son de texto y cuántos son comentarios (usa `nodeType`).
- El título de la primera y de la última tarjeta (`firstElementChild` y `lastElementChild`). Si la lista está vacía, indícalo.
- El texto del `<h3>` de la tarjeta que va **después** de la primera, usando `nextElementSibling`.

Pruébala **antes** de pulsar Cargar Incidencias (con las tarjetas de prueba del HTML) y después. ¿Por qué salen números distintos de nodos y de elementos?
