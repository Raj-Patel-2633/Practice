# Node.js CRUD REST API setup
_Exported on 3/3/2026 at 12:06:36 GMT+5:30 from Cursor (2.5.26)_

---

**User**

Create a new Node.js project for a simple CRUD REST API.

Requirements:
- Use Express.js
- Use Mongoose
- Use dotenv
- Use cors
- Use nodemon for development

Steps:
1. Initialize npm project
2. Install required dependencies
3. Create basic folder structure:

backend/
 ├── server.js
 ├── config/
 │    └── db.js
 ├── models/
 │    └── Item.js
 ├── routes/
 │    └── itemRoutes.js
 ├── controllers/
 │    └── itemController.js
 └── .env

Also add scripts in package.json:
- "start": "node server.js"
- "dev": "nodemon server.js"

Do not write business logic yet. Only setup.

---

**Cursor**

I’ll set up the `backend/` Node project from scratch: create the folder structure, initialize `package.json`, install Express/Mongoose/dotenv/cors + nodemon (dev), then add the minimal server/db/model/routes/controller scaffolding (no real CRUD logic yet).

Next I’m going to create the `backend/` directory tree, run `npm init -y` inside it, and install the dependencies (including nodemon as a dev dependency).

I’m updating `backend/package.json` scripts to include `start` and `dev`, and pointing the entry file at `server.js` to match your folder layout.

Now I’m adding the scaffold files (`server.js`, DB connector, model, controller, and routes) plus a starter `.env` so the project boots once you set a valid MongoDB connection string.

## Done: Node.js CRUD API project scaffold (`backend/`)

### What’s created
- **Dependencies installed**: `express`, `mongoose`, `dotenv`, `cors`
- **Dev dependency installed**: `nodemon`
- **Folder structure created** (as requested):

```text
backend/
 ├── server.js
 ├── config/
 │    └── db.js
 ├── models/
 │    └── Item.js
 ├── routes/
 │    └── itemRoutes.js
 ├── controllers/
 │    └── itemController.js
 └── .env
```

### `package.json` scripts added
- **start**: `node server.js`
- **dev**: `nodemon server.js`

### How to run
From `c:\Users\HomePC\Desktop\internship\week 7\day02`:

```bash
cd backend
npm run dev
```

`backend/.env` is already created; update `MONGO_URI` if needed.

---

**User**

Implement full CRUD functionality in controllers/itemController.js using the Item Mongoose model.

Requirements:

1. Implement these functions:
   - getItems → Fetch all items from database
   - getItemById → Fetch single item using req.params.id
   - createItem → Create new item using req.body
   - updateItem → Update item by id
   - deleteItem → Delete item by id

2. Technical requirements:
   - Use async/await
   - Use try/catch error handling
   - Return proper HTTP status codes:
     - 200 → Success
     - 201 → Created
     - 404 → Not found
     - 500 → Server error

3. Validation:
   - Check if required fields exist before creating or updating
   - Return validation error messages

4. Remove placeholder code if present.

5. Keep code simple, clean, and beginner friendly.

---

**Cursor**

I’m going to replace the placeholder controller with real async CRUD handlers using the `Item` Mongoose model, including simple validation (e.g. requiring `name`) and consistent status codes (201 on create, 404 when missing, 500 on unexpected errors).

## CRUD implemented in `controllers/itemController.js`

Implemented real CRUD handlers using the `Item` Mongoose model:

- **`getItems`**: fetch all items (200)
- **`getItemById`**: fetch by `req.params.id` (200 / 404)
- **`createItem`**: create from `req.body` (validates `name`) (201 / 400)
- **`updateItem`**: update by id (validates `name`) (200 / 400 / 404)
- **`deleteItem`**: delete by id (200 / 404)

All functions use **async/await**, **try/catch**, return **500** on unexpected errors, and remove the old placeholder code.

---

**User**

Create a simple CRUD frontend using Vanilla JavaScript.

Requirements:

1. Create frontend folder with:
   - index.html
   - style.css
   - script.js

2. UI Requirements:
   - Form with input field for item name and submit button
   - Display list of items from backend API
   - Show delete button next to each item

3. Backend API URL:
http://localhost:5000/api/items

4. Implement:
- Fetch items on page load
- Create item using POST request
- Delete item using DELETE request

5. Use:
- async/await
- fetch API
- Clean and minimal UI

Do not add authentication yet.

---

**Cursor**

### Frontend CRUD UI created

- **Folder & files**: Added `frontend/index.html`, `frontend/style.css`, and `frontend/script.js`.
- **UI**: Simple centered card with a form (item name + submit) and a list of items, each with a **Delete** button.
- **Behavior (Vanilla JS, async/await + fetch)**:
  - On page load, `GET http://localhost:5000/api/items` and render the list.
  - On form submit, `POST` to `http://localhost:5000/api/items` and reload the list.
  - On delete button click, `DELETE http://localhost:5000/api/items/:id` and remove the item.
- To use it, start your backend (`npm run dev` in `backend`) and then open `frontend/index.html` in the browser.

---

**User**

Modify the frontend CRUD app to use manual fetching of tasks.

New Requirements:

1. Remove automatic fetching of items on page load.

2. Add a "Get Tasks" button.

3. When user clicks "Get Tasks":
   - Fetch tasks from backend API
   - Display tasks in list format

4. Each task should show:
   - Task name
   - Delete button

5. Delete button should:
   - Call DELETE API
   - Refresh task list after deletion

6. Keep UI simple and clean.

7. Use:
- Vanilla JavaScript
- Fetch API
- Async/Await

Do not add authentication or advanced features.

---

**Cursor**

### Frontend updated to manual fetching with “Get Tasks”

- **UI changes**
  - Heading now says **“Tasks”**.
  - Added a **“Get Tasks”** button (`id="get-tasks"`) below the form.
  - Placeholder/button text now say **“task”** instead of “item”.

- **Behavior changes (`script.js`)**
  - Removed automatic load on page load (`window.addEventListener("DOMContentLoaded", loadItems);` is gone).
  - Added `getTasksBtn` and a click listener: clicking **Get Tasks** calls `loadItems()` (async/await + `fetch`).
  - `loadItems()` fetches from `http://localhost:5000/api/items` and renders the list (task name + Delete button).
  - `deleteItem(id)` still calls the **DELETE** API, but now **calls `await loadItems()` after a successful delete** so the list refreshes from the backend.

