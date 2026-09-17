'use strict'

import { mediaDe3 } from "../funciones/media.js"
import {mostrarMedia} from "../funciones/mostrarMedia.js"

let mediaEquipoJuan = mediaDe3(89,120,103)
let mediaEquipoMiguel = mediaDe3(116,94,123)
let mediaEquipoMaria = mediaDe3(97,134,105)

mostrarMedia(mediaEquipoJuan, "Juan")
mostrarMedia(mediaEquipoMiguel, "Miguel")
mostrarMedia(mediaEquipoMaria, "Maria")