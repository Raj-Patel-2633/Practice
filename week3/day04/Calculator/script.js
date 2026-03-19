// alert("Linked");
 
let num=document.querySelectorAll(".number");
let op=document.querySelectorAll(".operator");
let ac=document.getElementById("AC");
let equals_to=document.getElementById("equalsto");
let display=document.getElementById("display"); 


// let num1="";
// let num2="";
// let operator="";

num.forEach((nums)=>{
    nums.addEventListener('click',()=>{
        let entered_num=nums.textContent;
        // console.log("Reached");
        display.innerText+=entered_num;
    })
})

op.forEach((e)=>{
    e.addEventListener('click',()=>{
        display.innerText+=e.textContent;
    })
})

equals_to.addEventListener('click',()=>{
    console.log("clicked equals to")
    let display_string=display.textContent;
    let n=display_string.length;
    // console.log(n);
    let ptr=0;
    let num1="";
    let num2="";
    while(ptr<n && display_string[ptr]!="+" &&display_string[ptr]!="-" && display_string[ptr]!="*"  &&  display_string[ptr]!="/"){
        num1+=(display_string[ptr]);
        ptr++;
    }
    let op=display_string[ptr];
    ptr++;

    while(ptr<n){
         num2+=(display_string[ptr]);
         ptr++;
    }

    let n_num1=Number(num1);
    let n_num2=Number(num2);
    console.log(n_num1);
    console.log(n_num2);
    let result;
    if(op==="+"){
        result=n_num1+n_num2;
    } else if(op==="-"){
        result=n_num1-n_num2;
    } else if(op==="*"){
        result=n_num1*n_num2;
    } else if(op==="/"){
        if(n_num2!=0){
            result=n_num1/n_num2;
        } else{
            result="Cannot divide with zero"
        }
    }
    display.innerText=result;    
})

ac.addEventListener('click',()=>{
    display.innerText=""
})

// equals_to.addEventListener('click',()=>{
//     console.log("Hero");
// })
