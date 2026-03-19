let div=document.getElementsByClassName("container");
let add_btn=document.getElementById("add");
let sub_btn=document.getElementById("sub");
let temp=document.getElementsByClassName("temp");

add_btn.addEventListener('click',(e)=>{
    e.preventDefault();
    let new_div=document.createElement("div");
    let name=document.createElement("label")
    name.innerText="Name";
    let namefield=document.createElement("input");
    let password=document.createElement("label")
    password.innerText="Password";
    let passwordfield=document.createElement("input");
    console.log("reached till here")
    
    new_div.append(name);
    new_div.append(namefield);
    new_div.append(password);
    new_div.append(passwordfield);
    
    temp.appendChild(new_div);
    // parent.append(new_div);
    // temp.appendChild(new_div);
    
    // document.appendChild(new_div);
    
})

// add_btn.addEventListener('click',(e)=>{
//     e.preventDefault();
//     div.append(temp);
// })

// sub_btn.addEventListener('click',(this)=>{
    
// })

sub_btn.addEventListener('click',()=>{

})