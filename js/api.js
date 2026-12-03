const BASE_URL = "https://jsonplaceholder.typicode.com/todos";

export async function fetchTodos(limit = 10) {
  const response = await fetch(`${BASE_URL}?_limit=${limit}`);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json(); // [{ userId, id, title, completed }, ...]
}