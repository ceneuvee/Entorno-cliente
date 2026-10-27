import React from "react";

const Actores = ({listaActores}) => {

    return (

        <div>

            {listaActores.map((v,i)=>{

                return (

                    <div>

                        <img src={v.imagen} alt="imagenActor" />
                        <h4>{v.nombre}</h4>
                        <p>{v.biografia}</p>

                    </div>

                )

            })}

        </div>

    )
    
}

export default Actores;