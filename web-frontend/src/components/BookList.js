import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useHistory } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const { user } = useAuth();
  const history = useHistory();

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('/api/books');
        setBooks(res.data);
      } catch (err) {
        console.error('Fetch books error:', err);
      }
    };
    fetchBooks();
  }, []);

  const handleBorrow = async (bookId) => {
    try {
      await axios.post('/api/borrow', { bookId });
      setBooks(books.map(b => b._id === bookId ? { ...b, available: b.available - 1 } : b));
    } catch (err) {
      alert(err.response?.data?.message || 'Borrow failed');
    }
  };

  const filteredBooks = books.filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="container">
      <h2>Books</h2>
      {user?.role === 'librarian' && <button onClick={() => history.push('/add-book')}>Add Book</button>}
      <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by title or author" />
      <div className="book-list">
        {filteredBooks.map(book => (
          <div key={book._id} className="book-card">
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>ISBN: {book.isbn}</p>
            <p>Available: {book.available}</p>
            {user?.role === 'borrower' && <button onClick={() => handleBorrow(book._id)} disabled={book.available < 1}>Borrow</button>}
            {user?.role === 'librarian' && <button onClick={() => history.push(`/edit-book/${book._id}`)}>Edit</button>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookList;