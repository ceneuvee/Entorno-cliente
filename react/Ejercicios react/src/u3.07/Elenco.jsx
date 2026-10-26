const Elenco = ({listaElenco}) => {

    return (

        <>
        
            {listaElenco.map((v,i,a)=>{

                return <h2 key={i}>{v}</h2>

            })}

        </>

    )

}

export default Elenco;