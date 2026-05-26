import BookCard from "./BookCard";

export default function BookList({ books, onEdit, onDelete }) {
  if (books.length === 0) {
    return <p className="empty-state">No books found.</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
