const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');
const express = require('express');

const app = express();
app.use(express.json());

const libraryEmitter = new EventEmitter();
libraryEmitter.on('Book Issued', (book) => {
  console.log(`[Event: Book Issued] "${book.title}" (ID: ${book.id}) has been issued.`);
});

const books = [
  { id: 1, title: 'Clean Code', author: 'Robert C. Martin', available: true },
  { id: 2, title: 'You Don\'t Know JS', author: 'Kyle Simpson', available: true },
  { id: 3, title: 'Design Patterns', author: 'Erich Gamma', available: false },
];

// FS module: create daily report file + blocking vs non-blocking example
const reportFile = path.join(__dirname, 'daily_report.txt');
const reportContent = `Daily Library Report (${new Date().toISOString()}): Total Books = ${books.length}\n`;

fs.writeFileSync(reportFile, reportContent);
console.log('[FS Blocking] Daily report created synchronously.');

fs.readFile(reportFile, 'utf8', (err, data) => {
  if (!err) {
    console.log('[FS Non-Blocking] Report contents:', data.trim());
  }
});
console.log('[FS Non-Blocking] Async read scheduled; continuing execution...');

// Callback-based function for book loan history
function getBookLoanHistory(bookId, callback) {
  setTimeout(() => {
    const history = [
      { bookId, borrower: 'Aarav', date: '2026-10-10', returned: true },
      { bookId, borrower: 'Zoya', date: '2026-11-02', returned: false },
    ];
    callback(null, history);
  }, 60);
}

// Express routes
app.get('/books', (req, res) => {
  res.json(books);
});

app.get('/search', (req, res) => {
  const parsedUrl = url.parse(req.originalUrl, true);
  const titleQuery = (parsedUrl.query.title || '').toLowerCase();
  const matches = books.filter((b) => b.title.toLowerCase().includes(titleQuery));
  res.json({ query: titleQuery, results: matches });
});

app.post('/books/add', (req, res) => {
  const { title, author, available = true } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' });
  }
  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author,
    available,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/books/:id', (req, res) => {
  const bookId = Number(req.params.id);
  const book = books.find((b) => b.id === bookId);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  Object.assign(book, req.body);
  if (req.body.available === false) {
    libraryEmitter.emit('Book Issued', book);
  }

  getBookLoanHistory(book.id, (err, loanHistory) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ book, loanHistory });
  });
});

const EXPRESS_PORT = 3000;
app.listen(EXPRESS_PORT, () => {
  console.log(`Library Express API running on http://localhost:${EXPRESS_PORT}`);
});

// HTTP server for /status route
const STATUS_PORT = 3001;
const statusServer = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  if (parsed.pathname === '/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'Library System Operational', totalBooks: books.length }));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Not Found');
  }
});

statusServer.listen(STATUS_PORT, () => {
  console.log(`Library Status HTTP server running on http://localhost:${STATUS_PORT}/status`);
});
