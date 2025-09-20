const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Vendor } = require('../models');
require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

// in-memory blacklist (demo only)
const tokenBlacklist = new Set();

async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  // If vendor, include vendorId in token
  let vendorId = null;
  if (user.role === 'vendor') {
    const v = await Vendor.findOne({ where: { userId: user.id } });
    vendorId = v ? v.id : null;
  }

  const token = jwt.sign({ userId: user.id, role: user.role, vendorId }, JWT_SECRET, { expiresIn: '8h' });
  return res.json({ token, user: { id: user.id, fullName: user.fullName, email: user.email, role: user.role, vendorId } });
}


function logout(req, res) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(400).json({ message: 'Missing auth header' });
  const token = authHeader.split(' ')[1];
  if (!token) return res.status(400).json({ message: 'Invalid auth header' });
  tokenBlacklist.add(token); // blacklist this token
  return res.json({ ok: true });
}

function isTokenBlacklisted(token) {
  return tokenBlacklist.has(token);
}

async function me(req, res) {
  // authMiddleware would have set req.user
  const info = req.user;
  const user = await User.findByPk(info.userId, { attributes: ['id','fullName','email','role'] });
  return res.json({ user, vendorId: info.vendorId || null });
}

module.exports = { login ,logout, isTokenBlacklisted, me };
