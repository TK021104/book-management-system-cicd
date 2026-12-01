import { useState } from "react";
import BookItem from "./BookItem";

function BookList({ books, onEdit, onDelete }) {
  const [search, setSearch] = useState("");

  // Filter books based on search
  const filteredBooks = books.filter((book) => {
    return (
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.id.toString().includes(search)
    );
  });

  return (
    <section className="books-section">
      <div className="section-heading">
        <h2>All Books</h2>
        <span>{filteredBooks.length} Books</span>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search by title, author or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {search && (
          <button className="clear-search" onClick={() => setSearch("")}>
            Clear
          </button>
        )}
      </div>

      {filteredBooks.length === 0 ? (
        <p className="message">
          {search ? "No matching books found." : "No books available."}
        </p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Book Title</th>
                <th>Author</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredBooks.map((book) => (
                <BookItem
                  key={book.id}
                  book={book}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default BookList;
