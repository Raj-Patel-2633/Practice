const header=document.getElementById('header')
const btn=document.getElementById('btn')

btn.addEventListener('click',()=>{
    if(header.innerText=="Hello I am learning Javascript"){
         header.innerText='Hello I am learning HTML';
    } else{
         header.innerText='Hello I am learning Javascript';
    }
})