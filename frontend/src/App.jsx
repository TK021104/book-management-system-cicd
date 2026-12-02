
import { useState, useEffect } from 'react';

import Header from './components/Header';
import Footer from './components/Footer';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

import './App.css';

function App() {

  const API_URL = 'http://localhost:3000/books';

  const [books, setBooks] = useState([]);
  const [editBook, setEditBook] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // GET: Fetch all books
  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Failed to fetch books');
      }

      const data = await response.json();

      setBooks(data);
    }
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
  };

  // Fetch books when component loads
  useEffect(() => {
    fetchBooks();
  }, []);

  // POST: Add a book / PUT: Update a book
  const handleSubmit = async (bookData) => {
    try {
      setError('');

      let response;

      if (editBook === null) {

        // POST request
        response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bookData)
        });

      } else {

        // PUT request
        response = await fetch(`${API_URL}/${editBook.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(bookData)
        });

      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Operation failed');
      }

      setEditBook(null);

      await fetchBooks();
    }
    catch (err) {
      setError(err.message);
    }
  };

  // Select a book for editing
  const handleEdit = (book) => {
    setEditBook(book);
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  // DELETE: Delete a book
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      'Are you sure you want to delete this book?'
    );

    iff (!confirmDelete) {
      return;
    }

    try {
      setError('');

      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Delete failed');
      }

      if (editBook && editBook.id === id) {
        setEditBook(null);
      }

      await fetchBooks();
    }
    catch (err) {
      setError(err.message);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditBook(null);
  };

  return (
    <div className="app-container">

      <Header />

      <main className="main-content">

        {error && (
          <p className="error-message">{error}</p>
        )}

        {loading && (
          <p className="message">Loading books...</p>
        )}

        <BookForm
          onSubmit={handleSubmit}
          editBook={editBook}
          onCancel={handleCancel}
        />

        <BookList
          books={books}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

      </main>

      <Footer />

    </div>
  );
}

export default App;
