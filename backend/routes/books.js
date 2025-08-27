const express = require('express');
const authMiddleware = require('../middleware/auth');
const { getAll, create, update, remove } = require('../services/bookService');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    res.json(await getAll());
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', authMiddleware(['librarian']), async (req, res) => {
  try {
    res.status(201).json(await create(req.body));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/:id', authMiddleware(['librarian']), async (req, res) => {
  try {
    res.json(await update(req.params.id, req.body));
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:id', authMiddleware(['librarian']), async (req, res) => {
  try {
    await remove(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;