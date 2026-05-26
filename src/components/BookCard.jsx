export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="book-card">
      <div className="book-card__header">
        <h3 className="book-card__title">{book.title}</h3>
        <span className="book-card__year">{book.publicationYear}</span>
      </div>
      <p className="book-card__author">{book.author}</p>
      <span className="book-card__genre">{book.genre}</span>
      {book.description && (
        <p className="book-card__description">{book.description}</p>
      )}
      <div className="book-card__actions">
        <button className="btn btn--edit" onClick={() => onEdit(book)}>
          Edit
        </button>
        <button className="btn btn--delete" onClick={() => onDelete(book.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}
