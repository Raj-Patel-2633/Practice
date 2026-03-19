let selectedRole = "employee";

const roleEmployee = document.getElementById("roleEmployee");
const roleSupport = document.getElementById("roleSupport");

roleEmployee.addEventListener("click", () => {
    selectedRole = "employee";
    roleEmployee.classList.add("active");
    roleSupport.classList.remove("active");
    });

roleSupport.addEventListener("click", () => {
    selectedRole = "support";
    roleSupport.classList.add("active");
    roleEmployee.classList.remove("active");
    });

document.getElementById("next_btn").addEventListener("click", () => {
    document.getElementById("screen1").classList.remove("active");
    document.getElementById("screen2").classList.add("active");
    });

document.getElementById("back_button").addEventListener("click", () => {
    document.getElementById("screen2").classList.remove("active");
    document.getElementById("screen1").classList.add("active");
    });

const eyeOpen = `
<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
<circle cx="12" cy="12" r="3"/>
`;

const eyeOff = `
<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
<path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
<line x1="1" y1="1" x2="23" y2="23"/>
`;

document.querySelectorAll(".toggle-eye").forEach(btn => {

    btn.addEventListener("click", () => {

    const target = document.getElementById(btn.dataset.target);
    const icon = btn.querySelector("svg");

    if(target.type === "password"){
    target.type = "text";
    icon.innerHTML = eyeOpen;
    }
    else{
    target.type = "password";
    icon.innerHTML = eyeOff;
}

    });

});