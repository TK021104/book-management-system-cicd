
const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Initial book data
const initialBooks = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 350
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        price: 450
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 300
    }
];

// In-memory array to store books
let books = [...initialBooks];

// Reset data before each automated test
function resetBooks() {
    books = initialBooks.map(book => ({ ...book }));
}

// 1. GET - Fetch all books
app.get('/books', (req, res) => {
    res.json(books);
});

// 2. GET - Fetch a single book by ID
app.get('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json(book);
});

// 3. POST - Add a new book
app.post('/books', (req, res) => {
    const newBook = {
        id: books.length > 0
            ? Math.max(...books.map(b => b.id)) + 1
            : 1,
        title: req.body.title,
        author: req.body.author,
        price: req.body.price
    };

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});

// 4. PUT - Update an existing book
app.put('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    book.title = req.body.title;
    book.author = req.body.author;
    book.price = req.body.price;

    res.json({
        message: "Book updated successfully",
        book: book
    });
});

// 5. DELETE - Delete a book
app.delete('/books/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    books = books.filter(b => b.id !== id);

    res.json({
        message: "Book deleted successfully"
    });
});

// Home route
app.get('/', (req, res) => {
    res.send('Book Management API is running!');
});

// Start server only when this file is run directly
if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running on port ${port}`);
    });
}

// Export app and reset function for automated testing
module.exports = { app, resetBooks };
