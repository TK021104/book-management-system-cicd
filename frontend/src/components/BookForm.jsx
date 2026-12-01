import { useState, useEffect } from "react";

function BookForm({ onSubmit, editBook, onCancel }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");

  // Fill the form when editing a book
  useEffect(() => {
    if (editBook) {
      setTitle(editBook.title);
      setAuthor(editBook.author);
      setPrice(editBook.price);
    } else {
      setTitle("");
      setAuthor("");
      setPrice("");
    }
  }, [editBook]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[A-Za-z]+( [A-Za-z]+)*$/.test(author.trim())) {
      alert("Author name should contain only letters and spaces.");
      return;
    }

    if (Number(price) < 0) {
      alert("Price cannot be negative.");
      return;
    }

    const bookData = {
      title: title.trim(),
      author: author.trim(),
      price: Number(price),
    };

    onSubmit(bookData);
  };

  return (
    <section className="form-section">
      <h2>{editBook ? "Update Book" : "Add New Book"}</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Book Title</label>
          <input
            type="text"
            placeholder="Enter book title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="Enter author name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            pattern="[A-Za-z]+( [A-Za-z]+)*"
            title="Name should contain only letters and spaces"
            required
          />
        </div>

        <div className="form-group">
          <label>Price (₹)</label>
          <input
            type="number"
            placeholder="Enter book price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            min="0"
            required
          />
        </div>

        <div className="form-buttons">
          <button type="submit" className="submit-btn">
            {editBook ? "Update Book" : "Add Book"}
          </button>

          {editBook && (
            <button type="button" className="cancel-btn" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default BookForm;
