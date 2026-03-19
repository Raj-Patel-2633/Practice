const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");

form.addEventListener("submit", (e) => {
        e.preventDefault();

        const text = input.value.trim();
        if (!text) return;

        const li = document.createElement("li");
        const checkbox = document.createElement("input");
        const span = document.createElement("span");
        const btn = document.createElement("button");

        checkbox.type = "checkbox";
        span.textContent = text;
        btn.textContent = "🗑";
        btn.setAttribute('class','delbtn');

        checkbox.addEventListener("change", () => {
            li.classList.toggle("completed", checkbox.checked);
        });

        btn.addEventListener("click", () => {
            li.remove();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);

        input.value = "";
});
