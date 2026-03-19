import { useState } from "react"


const Log=({count})=>{
    return(
        <> 
        <h2> Counter value display using Log </h2>
        <p> Log Value : {count}</p>
        <p>{count===20?"Hey There! Be careful your log has reached 20":""}</p>
        </>
    )
}

export default Log;