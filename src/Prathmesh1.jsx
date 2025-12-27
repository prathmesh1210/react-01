function Prathmesh1(){
    const names= ["Prathmesh" , "Mango" , "sahil" ]
    return(
        <>
        <h1> Names</h1>
        <ul>
            { 
              names.map((name=>(
                <li> {name}</li>
              )))
            }

        </ul>
        </>

    )
}

export default Prathmesh1;