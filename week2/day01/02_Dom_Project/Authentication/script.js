const useremail=document.getElementById('useremail');
const password=document.getElementById('password');
const btn=document.getElementById('btn');
const ul=document.getElementById('ul');

btn.addEventListener('click',(e)=>{
    e.preventDefault();
    const email=useremail.value.toLowerCase();
    const pwd=password.value;
    if(!email || !pwd){
        alert("Please enter the login credentials")
    }else{
        ul.innerHTML='';
        const li=document.createElement('li');
        if((email.endsWith('.com') || email.endsWith('.in')) && email.includes('@')){
            
             if(pwd.length > 8){
                li.innerText="User Logged In Successfully"
            } else{
                li.innerText="Password Length Insufficient"
            }
            
        } else{

            if(pwd.length<8){
                li.innerText="Incorrect Email and Password Format"
            } else{
                li.innerText="Incorrect Email Format"
            }
        }
        ul.appendChild(li);
    }
})