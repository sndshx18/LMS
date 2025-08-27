const express = require('express');
const authMiddleware = require('../middleware/auth');
const { borrowBook, returnBook, getRecords } = require('../services/borrowService');
const router = express.Router();

router.post('/', authMiddleware(['borrower']), async (req, res) => {
  try {
    res.status(201).json(await borrowBook(req.user.id, req.body.bookId));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.post('/return', authMiddleware(['borrower']), async (req, res) => {
  try {
    res.json(await returnBook(req.user.id, req.body.borrowId));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', authMiddleware(['librarian']), async (req, res) => {
  try {
    res.json(await getRecords());
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;