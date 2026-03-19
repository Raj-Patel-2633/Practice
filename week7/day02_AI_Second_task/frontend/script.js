const API_URL = "http://localhost:5000/api/items";

const form = document.getElementById("item-form");
const nameInput = document.getElementById("item-name");
const itemsList = document.getElementById("items-list");
const messageEl = document.getElementById("message");
const getTasksBtn = document.getElementById("get-tasks");

function setMessage(text, type = "") {
  messageEl.textContent = text;
  messageEl.className = "message";
  if (type) {
    messageEl.classList.add(type);
  }
}

function createItemElement(item) {
  const li = document.createElement("li");
  li.className = "item";
  li.dataset.id = item._id;

  const nameSpan = document.createElement("span");
  nameSpan.className = "item-name";
  nameSpan.textContent = item.name;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteItem(item._id));

  li.appendChild(nameSpan);
  li.appendChild(deleteBtn);

  return li;
}

async function loadItems() {
  try {
    setMessage("Loading tasks...");
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error("Failed to load items");
    }

    const items = await res.json();
    itemsList.innerHTML = "";

    if (items.length === 0) {
      setMessage("No tasks yet. Add one above, then click Get Tasks.");
      return;
    }

    items.forEach((item) => {
      itemsList.appendChild(createItemElement(item));
    });

    setMessage("");
  } catch (err) {
    setMessage(err.message || "Could not load items.", "error");
  }
}

async function createItem(name) {
  try {
    const trimmed = name.trim();
    if (!trimmed) {
      setMessage("Please enter a name.", "error");
      return;
    }

    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: trimmed }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data.message || "Failed to create item.";
      setMessage(msg, "error");
      return;
    }

    nameInput.value = "";
    setMessage("Item created.", "success");
    // await loadItems();
  } catch (_err) {
    setMessage("Could not create item.", "error");
  }
}

async function deleteItem(id) {
  if (!id) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      const msg = data.message || "Failed to delete item.";
      setMessage(msg, "error");
      return;
    }

    setMessage("Task deleted.", "success");
    await loadItems();
  } catch (_err) {
    setMessage("Could not delete item.", "error");
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  createItem(nameInput.value);
});

if (getTasksBtn) {
  getTasksBtn.addEventListener("click", loadItems);
}

