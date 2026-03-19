let add = document.getElementById("add");
let sub = document.getElementById("sub");
let container = document.getElementById("container");
 
add.addEventListener("click", add_btn);
sub.addEventListener("click", min_btn);
 
function add_btn(e) {
    e.preventDefault();

    let newForm = document.createElement("form");
   
    let input1 = document.createElement("input");
    input1.type = "text";
    let input2 = document.createElement("input");
    input2.type = "text";
 
    let btnAdd = document.createElement("button");
    btnAdd.textContent = " + ";
    btnAdd.className = "add_func"; // Use .className
    btnAdd.addEventListener("click", copy); // Link the new button to the function
    
    let btnSub = document.createElement("button");
    btnSub.textContent = " - ";
    btnSub.className = "sub_func"; 
    btnSub.addEventListener("click", remove); 
    newForm.append(input1, input2, btnAdd, btnSub);
    container.appendChild(newForm);
}
 
function min_btn(e) {
    e.preventDefault();
    let forms = container.querySelectorAll("form");

}
