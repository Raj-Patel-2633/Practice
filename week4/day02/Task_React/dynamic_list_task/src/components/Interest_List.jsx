import { useState } from "react";

const Interest_List=({value,setValue})=>{
     const[input,setInput]=useState("");
     const[interest,setInterest]=useState([]);
     
     const add_task=()=>{
        if(input===""){
            alert("No Field Entered");    
        } else{
            if(interest.includes(input)){
                alert("Already present in the list, you cant enter duplicates");
            }
            else{
                // const newArry=interest
                setInterest([...interest,input]);
                console.log(interest)
                setInput(""); 
            }
          
        }
     }

    const delete_interest=(index_to_be_deleted)=>{
        setInterest(interest.filter((item,index)=>index!=index_to_be_deleted));
    }
     
     return(
        <> 
        <h2>Please enter your interests</h2>
        <input value={input} onChange={(e)=> setInput(e.target.value)} />
        <button onClick={add_task}>Add Interest</button>
        {/* <p>{interest.length===0?"No tasks entered":""}</p> */}
        {interest.length===0?<p>No Task Entered</p>:<></>}
         <ul> 
            {interest.map((item,index)=>{
              return <li key={index}>
                     {item}
                     <button onClick={()=>delete_interest(index)}>
                        X
                     </button>
                     </li>
            })}
         </ul>
        </>
     )
}

export default Interest_List;