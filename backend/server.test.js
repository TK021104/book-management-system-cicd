
const { test, before, after, beforeEach } = require('node:test');
const assert = require('node:assert/strict');

const { app, resetBooks } = require('./server');

let server;
let baseURL;

// Start a temporary server for testing
before(async () => {
    server = app.listen(0);

    await new Promise(resolve => server.once('listening', resolve));

    const address = server.address();
    baseURL = `http://127.0.0.1:${address.port}`;
});

// Reset book data before each test
beforeEach(() => {
    resetBooks();
});

// Close the temporary server after testing
after(async () => {
    await new Promise((resolve, reject) => {
        server.close(error => error ? reject(error) : resolve());
    });
});

test('GET /books should return all books', async () => {
    const response = await fetch(`${baseURL}/books`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.length, 3);
    assert.equal(data[0].title, 'The Alchemist');
});

test('GET /books/:id should return one book', async () => {
    const response = await fetch(`${baseURL}/books/1`);
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.title, 'The Alchemist');
});

test('GET /books/:id should return 404 for missing book', async () => {
    const response = await fetch(`${baseURL}/books/999`);
    const data = await response.json();

    assert.equal(response.status, 404);
    assert.equal(data.message, 'Book not found');
});

test('POST /books should add a new book', async () => {
    const response = await fetch(`${baseURL}/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: 'Clean Code',
            author: 'Robert C. Martin',
            price: 500
        })
    });

    const data = await response.json();

    assert.equal(response.status, 201);
    assert.equal(data.book.title, 'Clean Code');
});

test('PUT /books/:id should update a book', async () => {
    const response = await fetch(`${baseURL}/books/1`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            title: 'Updated Book',
            author: 'Updated Author',
            price: 600
        })
    });

    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data.book.title, 'Updated Book');
});

test('DELETE /books/:id should delete a book', async () => {
    const response = await fetch(`${baseURL}/books/1`, {
        method: 'DELETE'
    });

    assert.equal(response.status, 200);

    const booksResponse = await fetch(`${baseURL}/books`);
    const books = await booksResponse.json();

    assert.equal(books.length, 2);
});
