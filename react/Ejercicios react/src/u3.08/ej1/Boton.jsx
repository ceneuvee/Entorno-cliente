export const Boton = ({nombre, funcion, desactivado}) => {

    return (

        <button className="boton" onClick={funcion} disabled={desactivado}>
            {nombre}
        </button>
    )

}