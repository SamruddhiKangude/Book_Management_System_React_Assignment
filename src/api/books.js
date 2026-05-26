const API_URL = "http://localhost:3001/books";

async function handleResponse(res) {
  if (!res.ok) {
    const error = new Error(`API error: ${res.status} ${res.statusText}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

export async function fetchBooks() {
  const res = await fetch(API_URL);
  return handleResponse(res);
}

export async function fetchBook(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return handleResponse(res);
}

export async function createBook(book) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return handleResponse(res);
}

export async function updateBook(id, book) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(book),
  });
  return handleResponse(res);
}

export async function deleteBook(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return handleResponse(res);
}
