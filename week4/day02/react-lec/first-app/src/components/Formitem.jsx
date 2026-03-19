import { useEffect, useState } from "react";

const Form_item = (props)=>{
    const [inputvalue,setInputvalue]= useState("");

    useEffect(()=>{
        // console.log("inputvalue:",inputvalue)
        if(inputvalue==="qwerty"){
            alert("In  useffect");
        }
    },[inputvalue])

    return (
        <>
        <input value={inputvalue}  onChange={(e)=> setInputvalue(e.target.value)}/>
        <br />
        {
        // <p>Conditional Rendering</p>
        // {
        //     inputvalue==='abc'?
        //     <button>Test</button>:
        //     <input value={'test'}/>
        // }
    }
    
        </>
    )
}

export default Form_item;