const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const register = async ({ email, password, name, role }) => {
  if (!email || !password || !name) throw new Error('All fields required');
  if (!/^[a-zA-Z\s]+$/.test(name)) throw new Error('Invalid name format');
  if (password.length < 6) throw new Error('Password must be at least 6 characters');
  const existing = await User.findOne({ email });
  if (existing) throw new Error('Email already exists');
  const hashed = await bcrypt.hash(password, 10);
  const user = new User({ email, password: hashed, name, role });
  await user.save();
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password))) throw new Error('Invalid credentials');
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

module.exports = { register, login };