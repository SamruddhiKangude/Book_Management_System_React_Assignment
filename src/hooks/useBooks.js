import { useState, useEffect, useCallback } from "react";
import * as booksApi from "../api/books";

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDemo, setIsDemo] = useState(false);

  const loadBooks = useCallback(async (options = {}) => {
    const { showLoading = false } = options;
    if (showLoading) {
      setLoading(true);
      setError(null);
    }
    try {
      const data = await booksApi.fetchBooks();
      setBooks(data);
      setIsDemo(booksApi.isDemoMode());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadBooks({ showLoading: false });
  }, [loadBooks]);

  const addBook = async (book) => {
    try {
      const created = await booksApi.createBook(book);
      setBooks((prev) => [...prev, created]);
      setIsDemo(booksApi.isDemoMode());
      return created;
    } catch (err) {
      throw new Error(`Failed to add book: ${err.message}`, { cause: err });
    }
  };

  const editBook = async (id, book) => {
    try {
      const updated = await booksApi.updateBook(id, book);
      setBooks((prev) => prev.map((b) => (b.id === id ? updated : b)));
      setIsDemo(booksApi.isDemoMode());
      return updated;
    } catch (err) {
      throw new Error(`Failed to update book: ${err.message}`, { cause: err });
    }
  };

  const removeBook = async (id) => {
    try {
      await booksApi.deleteBook(id);
      setBooks((prev) => prev.filter((b) => b.id !== id));
      setIsDemo(booksApi.isDemoMode());
    } catch (err) {
      throw new Error(`Failed to delete book: ${err.message}`, { cause: err });
    }
  };

  return { books, loading, error, isDemo, addBook, editBook, removeBook, loadBooks };
}
