const router = require('express').Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const JWT_SECRET = process.env.JWT_SECRET || 'agriserve_secret_2024';

const signToken = (user) =>
  jwt.sign({ id: user._id.toString(), role: user.role }, JWT_SECRET, { expiresIn: '7d' });

const userPayload = (user) => ({
  id: user._id.toString(),
  name: user.name,
  phone: user.phone,
  role: user.role,
  location: user.location,
});

// ─── REGISTER ────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { name, phone, password, role, location } = req.body;

    // Validate
    if (!name || !name.trim()) return res.status(400).json({ message: 'Name is required' });
    if (!phone || !phone.trim()) return res.status(400).json({ message: 'Mobile number is required' });
    if (!password || password.length < 6) return res.status(400).json({ message: 'Password must be at least 6 characters' });

    const cleanPhone = phone.trim().replace(/\s/g, '');

    // Check duplicate
    const exists = await User.findOne({ phone: cleanPhone });
    if (exists) return res.status(409).json({ message: 'This phone number is already registered. Please sign in.' });

    const user = await User.create({
      name: name.trim(),
      phone: cleanPhone,
      password,
      role: role || 'farmer',
      location: location || 'Kopargaon, Maharashtra',
    });

    const token = signToken(user);
    return res.status(201).json({ token, user: userPayload(user) });

  } catch (err) {
    console.error('Register error:', err.message);
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Phone number already registered' });
    }
    return res.status(500).json({ message: 'Registration failed. Please try again.' });
  }
});

// ─── LOGIN ───────────────────────────────────────
router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;

    if (!phone || !password) return res.status(400).json({ message: 'Phone and password are required' });

    const cleanPhone = phone.trim().replace(/\s/g, '');
    const user = await User.findOne({ phone: cleanPhone });

    if (!user) return res.status(401).json({ message: 'No account found with this phone number' });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: 'Incorrect password. Please try again.' });

    const token = signToken(user);
    return res.json({ token, user: userPayload(user) });

  } catch (err) {
    console.error('Login error:', err.message);
    return res.status(500).json({ message: 'Login failed. Please try again.' });
  }
});

// ─── GET CURRENT USER ────────────────────────────
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json(userPayload(user));
  } catch (err) {
    console.error('Get me error:', err.message);
    return res.status(500).json({ message: 'Failed to get user' });
  }
});

module.exports = router;
