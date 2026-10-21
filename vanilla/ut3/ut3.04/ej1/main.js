"use strict";

import {mostrarEnMayuscula, nombresAlReves, devolverJson, recorrerJson} from "./biblioteca.js";

let cadenas = [`vlud`, `xd`, `bruh`, `a`, `b`];

mostrarEnMayuscula(cadenas);
let cadenasAlreves = nombresAlReves(cadenas);
let cadenasJson = devolverJson(cadenas);
recorrerJson(cadenasJson);

