import React, { useState } from 'react';
import axios from 'axios';
import useAuth from '../hooks/useAuth';

const Profile = () => {
  const { user, logout } = useAuth();
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put('/api/users', formData); // Note: This endpoint is not implemented in backend
      alert('Profile updated');
    } catch (err) {
      alert(err.response?.data?.message || 'Update failed');
    }
  };

  return (
    <div className="container">
      <h2>Profile</h2>
      <form onSubmit={handleSubmit}>
        <input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Name" required />
        <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="Email" required />
        <button type="submit">Update</button>
      </form>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Profile;