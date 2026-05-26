export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="book-card" data-genre={book.genre}>
      <div className="book-card__header">
        <h3 className="book-card__title">{book.title}</h3>
        <span className="book-card__year">{book.publicationYear}</span>
      </div>
      <p className="book-card__author">{book.author}</p>
      <span className="book-card__genre">{book.genre}</span>
      {book.description && <p className="book-card__description">{book.description}</p>}
      <div className="book-card__actions">
        <button className="btn btn--edit" onClick={() => onEdit(book)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button className="btn btn--delete" onClick={() => onDelete(book.id)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
          Delete
        </button>
      </div>
    </div>
  );
}
