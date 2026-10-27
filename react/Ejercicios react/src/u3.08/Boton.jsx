export const Boton = ({nombre, funcion}) => {

    return (

        <button className="boton" onClick={funcion}>
            {nombre}
        </button>
        
    )

}