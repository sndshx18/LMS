import React, { useState, useEffect } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import axios from 'axios';

const BookForm = () => {
  const [book, setBook] = useState({ title: '', author: '', isbn: '', quantity: '' });
  const { id } = useParams();
  const history = useHistory();

  useEffect(() => {
    if (id) {
      axios.get(`/api/books/${id}`)
        .then(res => setBook(res.data))
        .catch(err => console.error('Fetch book error:', err));
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await axios.put(`/api/books/${id}`, book);
      } else {
        await axios.post('/api/books', book);
      }
      history.push('/books');
    } catch (err) {
      alert(err.response?.data?.message || 'Operation failed');
    }
  };

  return (
    <div className="container">
      <h2>{id ? 'Edit Book' : 'Add Book'}</h2>
      <form onSubmit={handleSubmit}>
        <input value={book.title} onChange={(e) => setBook({ ...book, title: e.target.value })} placeholder="Title" required />
        <input value={book.author} onChange={(e) => setBook({ ...book, author: e.target.value })} placeholder="Author" required />
        <input value={book.isbn} onChange={(e) => setBook({ ...book, isbn: e.target.value })} placeholder="ISBN" required />
        <input type="number" value={book.quantity} onChange={(e) => setBook({ ...book, quantity: e.target.value })} placeholder="Quantity" min="1" required />
        <button type="submit">{id ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
};

export default BookForm;