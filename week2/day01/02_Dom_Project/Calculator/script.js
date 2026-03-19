const display=document.querySelector('.display');
const numbers=document.querySelectorAll('.number');
const operator=document.querySelectorAll('.operator');
const equals=document.querySelector('#equals');
const ac=document.querySelector('#ac');

numbers.forEach(button=>{
    button.addEventListener('click',()=>{
        display.value+=button.innerText;
    })
})
