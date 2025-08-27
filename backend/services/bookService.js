const Book = require('../models/Book');

const getAll = async () => await Book.find();

const create = async (data) => {
  if (!data.title || !data.author || !data.isbn || data.quantity < 1) throw new Error('Invalid book data');
  const existing = await Book.findOne({ isbn: data.isbn });
  if (existing) throw new Error('ISBN already exists');
  const book = new Book({ ...data, available: data.quantity });
  return await book.save();
};

const update = async (id, data) => {
  const book = await Book.findById(id);
  if (!book) throw new Error('Book not found');
  Object.assign(book, data);
  book.available = Math.min(book.available, data.quantity);
  return await book.save();
};

const remove = async (id) => {
  const book = await Book.findById(id);
  if (!book) throw new Error('Book not found');
  await book.deleteOne();
};

module.exports = { getAll, create, update, remove };