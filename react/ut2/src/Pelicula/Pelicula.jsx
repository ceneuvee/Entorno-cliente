const Pelicula = (props) => {

    return(

        <div>
                <h2>{props.titulo}</h2>
                <h4>{props.direccion}</h4>
                <img src={props.imagen} alt="portada" />
                <p>{props.children}</p>
        </div>

    )

}

export {Pelicula};