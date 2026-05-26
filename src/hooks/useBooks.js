import { useState, useEffect, useCallback } from "react";
import * as booksApi from "../api/books";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await booksApi.fetchBooks();
      setBooks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const addBook = async (book) => {
    const created = await booksApi.createBook(book);
    setBooks((prev) => [...prev, created]);
    return created;
  };

  const editBook = async (id, book) => {
    const updated = await booksApi.updateBook(id, book);
    setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
    return updated;
  };

  const removeBook = async (id) => {
    await booksApi.deleteBook(id);
    setBooks((prev) => prev.filter((b) => b.id !== id));
  };

  return { books, loading, error, addBook, editBook, removeBook, loadBooks };
}
