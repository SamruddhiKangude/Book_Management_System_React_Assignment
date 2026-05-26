import { useState, useMemo } from "react";
import { useBooks } from "./hooks/useBooks";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import "./App.css";

export default function App() {
  const { books, loading, error, addBook, editBook, removeBook, loadBooks } =
    useBooks();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const genres = useMemo(() => {
    const set = new Set(books.map((b) => b.genre));
    return [...set].sort();
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      const matchSearch =
        !search ||
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase());
      const matchGenre = !genre || b.genre === genre;
      return matchSearch && matchGenre;
    });
  }, [books, search, genre]);

  function handleEdit(book) {
    setEditingBook(book);
    setShowForm(true);
  }

  function handleDelete(id) {
    removeBook(id);
  }

  function handleFormSubmit(bookData) {
    if (editingBook) {
      return editBook(editingBook.id, bookData).then(() => {
        setEditingBook(null);
        setShowForm(false);
      });
    }
    return addBook(bookData);
  }

  function handleCancel() {
    setEditingBook(null);
    setShowForm(false);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Book Management System</h1>
        <p>View, add, update, and delete books</p>
      </header>

      <main className="app-main">
        <section className="toolbar">
          <SearchBar value={search} onChange={setSearch} />
          <GenreFilter genres={genres} value={genre} onChange={setGenre} />
          <button
            className="btn btn--add"
            onClick={() => {
              setEditingBook(null);
              setShowForm(true);
            }}
          >
            + Add Book
          </button>
        </section>

        {showForm && (
          <BookForm
            book={editingBook}
            onSubmit={handleFormSubmit}
            onCancel={handleCancel}
          />
        )}

        {loading && <p className="status-text">Loading books...</p>}
        {error && (
          <div className="error-box">
            <p>Error: {error}</p>
            <button className="btn btn--retry" onClick={loadBooks}>
              Retry
            </button>
          </div>
        )}
        {!loading && !error && (
          <BookList
            books={filteredBooks}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
}
