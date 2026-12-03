# To-Do App

A to-do app built with HTML, CSS, and plain JavaScript (ES modules). It loads tasks from an API and lets the user add, complete, and delete tasks. Changes live in memory only, so a refresh reloads the list from the API.

**API used:** `https://jsonplaceholder.typicode.com/todos?_limit=10`

## Project Structure

- `index.html` – page structure and module entry point.
- `css/style.css` – responsive layout and task state styling.
- `js/api.js` – fetches the tasks from the API. Nothing else.
- `js/ui.js` – builds and updates the HTML (list, count, loading/error/empty messages).
- `js/main.js` – holds the data, handles add/complete/delete, and connects `api.js` with `ui.js`.

## How to Run

Since this project uses ES modules (`type="module"`), run it using a local server instead of opening `index.html` directly:

1. Clone the repository:
   ```bash
   git clone [https://github.com/minhaj-iiuc/todo-app.git](https://github.com/minhaj-iiuc/todo-app.git)
   cd todo-app