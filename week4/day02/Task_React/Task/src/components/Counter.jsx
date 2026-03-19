import { useEffect, useState } from "react";


const Counter =({count,setCount})=>{
    
    useEffect(()=>{
        if(count===20){
            alert("Count Raised till 20");
        }
    },[count]) 
      
    const increment_value= ()=>{ 
        setCount(count+1);
    }

    const decrement_value=()=>{
        // if(count>0){ 
        //     setCount(count-1);
        // }

        
        
    }
   
    return (
        <>     
        <h1>Hey! This is the Counter implementation </h1>
        <button onClick={increment_value}>Increment</button>
        <button onClick={decrement_value} disabled={count===0}>Decrement</button>
        </>
    ) 
}
export default Counter;