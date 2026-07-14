const express = require('express');
const jwt = require('jsonwebtoken');

const router = express.Router();

// Dummy auth: one hardcoded demo user, credentials come from .env
// (Requirements say "dummy or basic login is acceptable" - this keeps
// the assignment scoped to CRUD + auth flow, not a full user system.)
router.post('/login', (req, res) => {
  const { username, password } = req.body;

  if (
    username === process.env.DEMO_USERNAME &&
    password === process.env.DEMO_PASSWORD
  ) {
    const token = jwt.sign({ username }, process.env.JWT_SECRET, {
      expiresIn: '2h',
    });
    return res.json({ token, username });
  }

  return res.status(401).json({ message: 'Invalid username or password.' });
});

module.exports = router;
