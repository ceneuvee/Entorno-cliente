"use strict";

const incidenciasIniciales = [
  { id: 1, titulo: "Proyector no enciende", aula: "A12", equipo: "Epson EB-X41", prioridad: "alta", fecha: "2026-11-02", estado: "pendiente", tareas: ["Revisar fusible", "Cambiar lámpara"] },
  { id: 2, titulo: "Teclado con teclas pegadas", aula: "B03", equipo: "PC-07", prioridad: "baja", fecha: "2026-11-04", estado: "pendiente", tareas: ["Limpiar teclado"] },
  { id: 3, titulo: "Sin conexión a red", aula: "A12", equipo: "PC-15", prioridad: "alta", fecha: "2026-11-05", estado: "resuelta", tareas: ["Comprobar cable", "Reiniciar switch", "Revisar IP"] },
  { id: 4, titulo: "Pantalla parpadea", aula: "C01", equipo: "Monitor LG 24", prioridad: "media", fecha: "2026-11-07", estado: "pendiente", tareas: ["Cambiar cable HDMI"] },
  { id: 5, titulo: "Impresora atasca papel", aula: "Secretaría", equipo: "HP LaserJet", prioridad: "media", fecha: "2026-11-08", estado: "pendiente", tareas: ["Abrir bandeja", "Limpiar rodillos"] },
  { id: 6, titulo: "Ratón no responde", aula: "B03", equipo: "PC-02", prioridad: "baja", fecha: "2026-11-10", estado: "resuelta", tareas: [] },
  { id: 7, titulo: "Altavoces sin sonido", aula: "Salón de actos", equipo: "Mesa Behringer", prioridad: "alta", fecha: "2026-11-12", estado: "pendiente", tareas: ["Revisar mesa", "Probar otro canal"] },
  { id: 8, titulo: "Windows no arranca", aula: "C01", equipo: "PC-21", prioridad: "alta", fecha: "2026-11-13", estado: "pendiente", tareas: ["Arrancar en modo seguro", "Restaurar sistema"] },
  { id: 9, titulo: "Pizarra digital descalibrada", aula: "A08", equipo: "SMART Board", prioridad: "media", fecha: "2026-11-15", estado: "resuelta", tareas: ["Recalibrar"] },
  { id: 10, titulo: "Portátil no carga", aula: "Departamento", equipo: "Lenovo T14", prioridad: "media", fecha: "2026-11-18", estado: "pendiente", tareas: ["Probar otro cargador"] },
];

export { incidenciasIniciales };
