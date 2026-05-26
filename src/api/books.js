const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/books";

let demoModeActive = false;

export function isDemoMode() {
  return demoModeActive;
}

const SEED_BOOKS = [
  {
    id: 1,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    genre: "Fiction",
    publicationYear: 1960,
    description: "A novel about racial injustice in the Deep South."
  },
  {
    id: 2,
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    publicationYear: 1949,
    description: "A dystopian novel set in a totalitarian society."
  },
  {
    id: 3,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Romance",
    publicationYear: 1813,
    description: "A romantic novel of manners."
  },
  {
    id: 4,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    genre: "Fiction",
    publicationYear: 1925,
    description: "A story of the mysteriously wealthy Jay Gatsby."
  },
  {
    id: 5,
    title: "Dune",
    author: "Frank Herbert",
    genre: "Science Fiction",
    publicationYear: 1965,
    description: "A science fiction saga set in the distant future."
  }
];

const LOCAL_STORAGE_KEY = "book_management_db";

function getLocalBooks() {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(SEED_BOOKS));
    return SEED_BOOKS;
  }
  try {
    return JSON.parse(data);
  } catch {
    return SEED_BOOKS;
  }
}

function saveLocalBooks(books) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(books));
}

// Fallback CRUD
function localFetchBooks() {
  return getLocalBooks();
}

function localCreateBook(book) {
  const books = getLocalBooks();
  const newBook = {
    ...book,
    id: books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1,
  };
  books.push(newBook);
  saveLocalBooks(books);
  return newBook;
}

function localUpdateBook(id, book) {
  const books = getLocalBooks();
  const updatedBook = { ...book, id: Number(id) };
  const updatedBooks = books.map((b) => (b.id === Number(id) ? updatedBook : b));
  saveLocalBooks(updatedBooks);
  return updatedBook;
}

function localDeleteBook(id) {
  const books = getLocalBooks();
  const filtered = books.filter((b) => b.id !== Number(id));
  saveLocalBooks(filtered);
}

async function handleResponse(res) {
  if (!res.ok) {
    const error = new Error(`API error: ${res.status} ${res.statusText}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

export async function fetchBooks() {
  try {
    const res = await fetch(API_URL);
    const data = await handleResponse(res);
    demoModeActive = false;
    return data;
  } catch (err) {
    console.warn("API Server unreachable. Falling back to LocalStorage demo mode.", err);
    demoModeActive = true;
    return localFetchBooks();
  }
}

export async function fetchBook(id) {
  if (demoModeActive) {
    const books = getLocalBooks();
    const found = books.find((b) => b.id === Number(id));
    if (!found) throw new Error("Book not found");
    return found;
  }
  try {
    const res = await fetch(`${API_URL}/${id}`);
    return await handleResponse(res);
  } catch {
    demoModeActive = true;
    return fetchBook(id);
  }
}

export async function createBook(book) {
  if (demoModeActive) {
    return localCreateBook(book);
  }
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    return await handleResponse(res);
  } catch {
    demoModeActive = true;
    return localCreateBook(book);
  }
}

export async function updateBook(id, book) {
  if (demoModeActive) {
    return localUpdateBook(id, book);
  }
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    return await handleResponse(res);
  } catch {
    demoModeActive = true;
    return localUpdateBook(id, book);
  }
}

export async function deleteBook(id) {
  if (demoModeActive) {
    return localDeleteBook(id);
  }
  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    return await handleResponse(res);
  } catch {
    demoModeActive = true;
    return localDeleteBook(id);
  }
}
