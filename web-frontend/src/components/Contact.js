import React, { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/contact', formData); // Note: This endpoint is not implemented in backend
      alert('Message sent');
    } catch (err) {
      alert('Failed to send message');
    }
  };

  return (
    <div className="container">
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Name" required />
        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Email" required />
        <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Message" required />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Contact;