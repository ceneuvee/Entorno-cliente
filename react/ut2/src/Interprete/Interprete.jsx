import React from "react";
import "./interprete.css";

const Interprete = (props) => {
    return (
    <>
        <div className="interprete-div">
            <img src={props.imagen} alt="arthur" />
            <h2>{props.nombre}</h2>
            <p>{props.children}</p>
        </div>
    </>
    )
}

export {Interprete};