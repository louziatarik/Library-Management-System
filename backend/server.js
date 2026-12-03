const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = 'library_secret_key_2024';

// ============ AUTH ============

// Register
app.post('/api/auth/register', (req, res) => {
    const { name, email, password } = req.body;
    const hashedPassword = bcrypt.hashSync(password, 10);
    db.run(`INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)`,
    [name, email, hashedPassword], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'User registered', userId: this.lastID });
    });
});

// Login
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, user) => {
        if (err || !user) return res.status(400).json({ error: 'User not found' });
        if (!bcrypt.compareSync(password, user.password_hash)) {
            return res.status(400).json({ error: 'Wrong password' });
        }
        const token = jwt.sign({ id: user.user_id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });
        res.json({ message: 'Login successful', token, role: user.role });
    });
});

// ============ BOOKS ============

// Get all books
app.get('/api/books', (req, res) => {
    db.all(`SELECT * FROM books`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Add book (admin only)
app.post('/api/books', (req, res) => {
    const { title, author, available_copies } = req.body;
    db.run(`INSERT INTO books (title, author, available_copies) VALUES (?, ?, ?)`,
    [title, author, available_copies || 1], function(err) {
        if (err) return res.status(400).json({ error: err.message });
        res.json({ message: 'Book added', bookId: this.lastID });
    });
});

// ============ LOANS ============

// Borrow book
app.post('/api/loans', (req, res) => {
    const { user_id, book_id, due_date } = req.body;
    db.get(`SELECT * FROM books WHERE book_id = ?`, [book_id], (err, book) => {
        if (err || !book) return res.status(400).json({ error: 'Book not found' });
        if (book.available_copies <= 0) return res.status(400).json({ error: 'No copies available' });

        db.run(`INSERT INTO loans (user_id, book_id, borrow_date, due_date, status) VALUES (?, ?, date('now'), ?, 'borrowed')`,
        [user_id, book_id, due_date], function(err) {
            if (err) return res.status(400).json({ error: err.message });
            db.run(`UPDATE books SET available_copies = available_copies - 1 WHERE book_id = ?`, [book_id]);
            res.json({ message: 'Book borrowed', loanId: this.lastID });
        });
    });
});

// Return book
app.put('/api/loans/:id/return', (req, res) => {
    const loanId = req.params.id;
    db.get(`SELECT * FROM loans WHERE loan_id = ?`, [loanId], (err, loan) => {
        if (err || !loan) return res.status(400).json({ error: 'Loan not found' });
        if (loan.status === 'returned') return res.status(400).json({ error: 'Already returned' });

        db.run(`UPDATE loans SET status = 'returned', return_date = date('now') WHERE loan_id = ?`, [loanId]);
        db.run(`UPDATE books SET available_copies = available_copies + 1 WHERE book_id = ?`, [loan.book_id]);
        res.json({ message: 'Book returned' });
    });
});

// Get my loans
app.get('/api/loans/my/:user_id', (req, res) => {
    db.all(`SELECT * FROM loans WHERE user_id = ?`, [req.params.user_id], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// ============ SERVER ============
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});