import React, { useState } from "react";
import ContadorLimite from "../ej2/ContadorLimite";
import { Boton } from "../ej1/Boton.jsx";

const ContadorLikes = () => {

    const likesIniciales = 0;
    const [likes, setLikes] = useState(likesIniciales);

    const dislikesIniciales = 0;
    const [dislikes, setDislikes] = useState(dislikesIniciales);

    const incrementar = (tipo) => tipo===`likes`?setLikes(likes+1):setDislikes(dislikes+1);

    return (

        <>
            <div>
                <Boton nombre="dar like" funcion={()=>incrementar(`likes`)}/>
                <Boton nombre="dar dislike" funcion={()=>incrementar(`dislikes`)}/>
                <p>Likes: {likes}</p>
                <p>Dislikes: {dislikes}</p>
            </div>
        </>

    )

}

export default ContadorLikes;