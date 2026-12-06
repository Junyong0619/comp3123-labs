require('dotenv').config();
const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// Demo account only. A real application reads users from a database
// and stores a bcrypt hash instead of the password.
const DEMO_USER = { id: 1, username: 'student', password: 'lab10pass', role: 'student' };

// POST /api/login -> checks the credentials and signs a token
app.post('/api/login', (req, res) => {
  const { username, password } = req.body || {};
  if (username !== DEMO_USER.username || password !== DEMO_USER.password) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }
  const token = jwt.sign(
    { sub: DEMO_USER.id, username: DEMO_USER.username, role: DEMO_USER.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );
  res.json({ token });
});

// Middleware: reads "Authorization: Bearer <token>" and verifies signature + expiry
function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Token missing' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalid or expired' });
  }
}

// GET /api/profile -> only reachable with a valid token
app.get('/api/profile', requireAuth, (req, res) => {
  res.json({ message: 'This data is protected by JWT', user: req.user });
});

app.listen(process.env.PORT, () => console.log(`Server on port ${process.env.PORT}`));
