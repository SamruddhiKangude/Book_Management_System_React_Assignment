import { useState, useEffect } from "react";

const emptyForm = {
  title: "",
  author: "",
  genre: "",
  publicationYear: "",
  description: "",
};

export default function BookForm({ book, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const isEditing = Boolean(book);

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || "",
        author: book.author || "",
        genre: book.genre || "",
        publicationYear: book.publicationYear?.toString() || "",
        description: book.description || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [book]);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        ...form,
        publicationYear: Number(form.publicationYear),
      };
      await onSubmit(payload);
      if (!isEditing) setForm(emptyForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>{isEditing ? "Edit Book" : "Add New Book"}</h2>
      {error && <p className="form-error">{error}</p>}
      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="author">Author</label>
        <input
          id="author"
          name="author"
          value={form.author}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="genre">Genre</label>
        <input
          id="genre"
          name="genre"
          value={form.genre}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="publicationYear">Publication Year</label>
        <input
          id="publicationYear"
          name="publicationYear"
          type="number"
          value={form.publicationYear}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          rows="3"
        />
      </div>
      <div className="form-actions">
        <button className="btn btn--submit" type="submit" disabled={submitting}>
          {submitting ? "Saving..." : isEditing ? "Update" : "Add Book"}
        </button>
        {isEditing && (
          <button
            className="btn btn--cancel"
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
