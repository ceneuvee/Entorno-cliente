import React, { useState } from "react";
import datos from "./peliculas.json";
import ListaPeliculas from "./ListaPeliculas.jsx";
import { Boton } from "../u3.08/Boton.jsx";

const Peliculas = () => {

    const listaInicial = datos.peliculas;
    const [lista, setLista] = useState(listaInicial);

    const anadirPelicula = () => {

        let pelicula = 
        {
        "id": 2,
        "nombre": "El sexto sentido",
        "director": "M. Night Shyamalan",
        "clasificacion": "Drama",
        "recaudacion": "$245 millones",
        "cartelera": "https://www.ecartelera.com/carteles/5400/5409/001.jpg",
        "nota": 8,
        "actores": [
          {
            "nombre": "Marlon Brando",
            "fechaNacimiento": "03/04/1924",
            "biografia": "Marlon Brando fue un influyente actor estadounidense...",
            "imagen": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Marlon_Brando_publicity_for_One-Eyed_Jacks.png/270px-Marlon_Brando_publicity_for_One-Eyed_Jacks.png"
          },
          {
            "nombre": "Al Pacino",
            "fechaNacimiento": "25/04/1940",
            "biografia": "Al Pacino es un actor y director de cine estadounidense...",
            "imagen": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Al_Pacino.jpg/220px-Al_Pacino.jpg"
          },
          {
            "nombre": "James Caan",
            "fechaNacimiento": "26/03/1940",
            "biografia": "James Caan es un actor estadounidense...",
            "imagen": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/James_Caan_Guillaume_Canet_Cannes_2013_cropped.jpg/220px-James_Caan_Guillaume_Canet_Cannes_2013_cropped.jpg"
          },
          {
            "nombre": "Robert Duvall",
            "fechaNacimiento": "05/01/1931",
            "biografia": "Robert Duvall es un actor y director estadounidense...",
            "imagen": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Robert_Duvall_by_David_Shankbone.jpg/250px-Robert_Duvall_by_David_Shankbone.jpg"
          },
          {
            "nombre": "Diane Keaton",
            "fechaNacimiento": "05/01/1946",
            "biografia": "Diane Keaton es una actriz estadounidense...",
            "imagen": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Diane_Keaton_by_Firooz_Zahedi_2.jpg/250px-Diane_Keaton_by_Firooz_Zahedi_2.jpg"
          }
        ],
        "resumen":"El Dr. Malcom Crowe es un conocido psicólogo infantil obsesionado con el doloroso recuerdo de un joven paciente desequilibrado al que fue incapaz de ayudar. Cole Sear es un aterrorizado y confuso niño de ocho años que necesita tratamiento, El Dr. Crowe ve la oportunidad de redimirse haciendo todo lo posible por ayudarle. Al principio Cole es muy reticente a la ayuda del psicólogo, pero poco a poco, va confiando en el doctor, quien sólo intenta ayudarle. Sin embargo, Malcom no está preparado para conocer la terrible verdad acerca del don sobrenatural de su paciente. Recibe visitas no deseadas de espíritus atormentados. Una de las películas más aclamadas del director indio M. Night Shyamalan."
      }
    
      setLista([...lista, pelicula]);

    }

    const quitarPelicula = (pelicula) => {

        setLista(

            lista.filter((v,i)=>{

                return v.nombre!=pelicula;

            })

        )

    }

    console.log(datos.peliculas)

    return (


        <>

            <div>
                <Boton nombre="añadir" funcion={anadirPelicula}></Boton>
                <ListaPeliculas listaPeliculas={lista} quitarPelicula={quitarPelicula} />

            </div>

        </>


    )

}

export default Peliculas;