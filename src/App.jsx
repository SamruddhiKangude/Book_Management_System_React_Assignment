import { useState, useMemo } from "react";
import { useBooks } from "./hooks/useBooks";
import BookList from "./components/BookList";
import BookForm from "./components/BookForm";
import SearchBar from "./components/SearchBar";
import GenreFilter from "./components/GenreFilter";
import "./App.css";

export default function App() {
  const { books, loading, error, isDemo, addBook, editBook, removeBook, loadBooks } = useBooks();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [editingBook, setEditingBook] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [toast, setToast] = useState(null);

  const genres = useMemo(() => {
    const set = new Set(books.map((b) => b.genre));
    return [...set].sort();
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((b) => {
      const matchSearch = !search ||
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.author.toLowerCase().includes(search.toLowerCase());
      const matchGenre = !genre || b.genre === genre;
      return matchSearch && matchGenre;
    });
  }, [books, search, genre]);

  const uniqueGenres = useMemo(() => new Set(books.map(b => b.genre)).size, [books]);

  function showToast(message, type = "success") {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }

  function handleEdit(book) { setEditingBook(book); setShowForm(true); }
  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this book?")) {
      removeBook(id).then(() => showToast("Book deleted successfully!"))
        .catch((err) => showToast(err.message, "error"));
    }
  }
  function handleFormSubmit(bookData) {
    if (editingBook) {
      return editBook(editingBook.id, bookData)
        .then(() => { setEditingBook(null); setShowForm(false); showToast("Book updated successfully!"); })
        .catch((err) => { showToast(err.message, "error"); throw err; });
    }
    return addBook(bookData)
      .then(() => { setShowForm(false); showToast("Book added successfully!"); })
      .catch((err) => { showToast(err.message, "error"); throw err; });
  }
  function handleCancel() { setEditingBook(null); setShowForm(false); }

  return (
    <div className="app">
      {toast && <div className={`toast toast--${toast.type}`}>{toast.message}</div>}

      <header className="app-header">
        <div className="header-decoration">
          <span /><span /><span /><span /><span />
        </div>
        <div className="header-content">
          <div className="header-top">
            <h1>Book Management System</h1>
            {isDemo ? (
              <span className="badge badge--demo" title="Mock API server not detected. Data is saved in browser LocalStorage.">
                <span className="badge-dot" />
                Demo Mode
              </span>
            ) : (
              <span className="badge badge--live" title="Connected to API Server">
                <span className="badge-dot" />
                Live API
              </span>
            )}
          </div>
          <p className="header-subtitle">View, add, update, and delete your book collection</p>
        </div>
      </header>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-value">{books.length}</span>
          <span className="stat-label">Total Books</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{uniqueGenres}</span>
          <span className="stat-label">Genres</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{filteredBooks.length}</span>
          <span className="stat-label">Showing</span>
        </div>
      </div>

      <main className="app-main">
        <section className="toolbar">
          <div className="search-wrapper">
            <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <GenreFilter genres={genres} value={genre} onChange={setGenre} />
          <button className="btn btn--add" onClick={() => { setEditingBook(null); setShowForm(true); }}>
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Book
          </button>
        </section>

        {showForm && (
          <BookForm key={editingBook ? editingBook.id : "new"} book={editingBook} onSubmit={handleFormSubmit} onCancel={handleCancel} />
        )}

        {loading && (
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Loading books...</p>
          </div>
        )}

        {error && (
          <div className="error-state">
            <div className="error-icon">!</div>
            <p className="error-text">Error: {error}</p>
            <button className="btn btn--retry" onClick={() => loadBooks({ showLoading: true })}>Retry</button>
          </div>
        )}

        {!loading && !error && (
          <BookList books={filteredBooks} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </main>
    </div>
  );
}
