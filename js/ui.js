const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const formMessage = document.getElementById("form-message");
const list = document.getElementById("todo-list");
const statusEl = document.getElementById("status");
const countEl = document.getElementById("count");

// ---------- States ----------
export function showLoading() {
  list.innerHTML = "";
  countEl.textContent = "";
  statusEl.textContent = "Loading tasks...";
  statusEl.className = "status";
}

export function showError(message) {
  list.innerHTML = "";
  countEl.textContent = "";
  statusEl.textContent = message;
  statusEl.className = "status status-error";
}

function showEmpty() {
  statusEl.textContent = "No tasks yet. Add one above!";
  statusEl.className = "status";
}

// ---------- Rendering ----------
export function renderTodos(todos) {
  list.innerHTML = "";

  if (todos.length === 0) {
    showEmpty();
    return;
  }
  statusEl.textContent = "";

  const fragment = document.createDocumentFragment();

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item${todo.completed ? " completed" : ""}`;
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.dataset.action = "toggle";
    checkbox.setAttribute(
      "aria-label",
      `Mark "${todo.title}" as ${todo.completed ? "incomplete" : "complete"}`
    );

    const title = document.createElement("span");
    title.className = "todo-title";
    title.textContent = todo.title; // textContent = XSS safe

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "delete-btn";
    delBtn.dataset.action = "delete";
    delBtn.setAttribute("aria-label", `Delete "${todo.title}"`);
    delBtn.textContent = "Delete";

    li.append(checkbox, title, delBtn);
    fragment.appendChild(li);
  });

  list.appendChild(fragment);
}

export function updateCount(todos) {
  const done = todos.filter((t) => t.completed).length;
  countEl.textContent = `${done} of ${todos.length} completed`;
}


export function showFormMessage(message) {
  formMessage.textContent = message;
}

export function clearForm() {
  input.value = "";
  formMessage.textContent = "";
  input.focus();
}

// ---------- Event binding ----------
export function bindAddForm(handler) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handler(input.value);
  });
}

export function bindListClick(onToggle, onDelete) {
  list.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    if (!action) return;

    const li = event.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);
    if (action === "toggle") onToggle(id);
    if (action === "delete") onDelete(id);
  });
}