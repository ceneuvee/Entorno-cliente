import { useState } from "react";
import ListadoPeliculas from "./ListadoPeliculas.jsx";
import ErrorPelicula from "./ErrorPelicula.jsx";

const Peliculas = () => {

    const listaInicial = [
        {
        titulo: "Spider-Man",
        cartel: "spiderman.jpg",
        resumen: "Un joven obtiene superpoderes.",
        elenco: ["Tom Holland", "Zendaya"]
    },
    {
        titulo: "Batman",
        cartel: "batman.jpg",
        resumen: "Un héroe protege Gotham.",
        elenco: ["Christian Bale", "Michael Caine"]
    }
    ];

    const [listado, setListado] = useState(listaInicial);

    return (

        <div>

            {Array.isArray(listado) && listado.length ? (
                <ListadoPeliculas peliculas={listaInicial}/>
            ) : <ErrorPelicula/>}

        </div>

    )

}

export default Peliculas;