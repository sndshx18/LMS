const Book = require('../models/Book');
const Borrow = require('../models/Borrow');

const borrowBook = async (userId, bookId) => {
  const book = await Book.findById(bookId);
  if (!book || book.available < 1) throw new Error('Book unavailable');
  const borrow = new Borrow({ userId, bookId });
  await borrow.save();
  book.available -= 1;
  await book.save();
  return borrow;
};

const returnBook = async (userId, borrowId) => {
  const borrow = await Borrow.findById(borrowId);
  if (!borrow || borrow.userId.toString() !== userId || borrow.returnDate) throw new Error('Invalid return request');
  borrow.returnDate = new Date();
  await borrow.save();
  const book = await Book.findById(borrow.bookId);
  book.available += 1;
  await book.save();
  return borrow;
};

const getRecords = async () => await Borrow.find().populate('userId', 'name email').populate('bookId', 'title');

module.exports = { borrowBook, returnBook, getRecords };