'use strict'

import { mediaDe3 } from "../funciones/media.js"
import {mostrarMedia} from "../funciones/mostrarMedia.js"

let mediaEquipoJuan = mediaDe3(89,120,103)
let mediaEquipoMiguel = mediaDe3(116,94,123)

mostrarMedia(mediaEquipoJuan, "Juan")
mostrarMedia(mediaEquipoMiguel, "Miguel")