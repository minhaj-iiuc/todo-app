import { fetchTodos } from "./api.js";
import {
  showLoading, showError, renderTodos, updateCount,
  showFormMessage, clearForm, bindAddForm, bindListClick
} from "./ui.js";

let todos = [];

function render() {
  renderTodos(todos);
  if (todos.length > 0) {
    updateCount(todos);
  } else {
    updateCount([]); // 0 of 0
  }
}

async function loadTodos() {
  showLoading();
  try {
    todos = await fetchTodos();
    render();
  } catch (error) {
    console.error(error);
    showError("Sorry, we could not load your tasks. Please check your internet connection and refresh the page.");
  }
}

function addTodo(rawTitle) {
  const title = rawTitle.trim();

  if (title === "") {
    showFormMessage("Please type a task before adding it.");
    return;
  }

  todos.unshift({
    id: Date.now(),
    title: title,
    completed: false
  });

  clearForm();
  render();
}

function toggleTodo(id) {
  const todo = todos.find(function (t) { return t.id === id; });
  if (todo) {
    todo.completed = !todo.completed;
    render();
  }
}

function deleteTodo(id) {
  todos = todos.filter(function (t) { return t.id !== id; });
  render();
}

bindAddForm(addTodo);
bindListClick(toggleTodo, deleteTodo);
loadTodos();