const express = require('express');

const app = express();
const PORT = process.env.PORT || 4001;

app.use(express.json());

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'auth-service' });
});

// Authentication endpoints
app.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }
  return res.status(200).json({
    message: 'Login successful',
    token: 'mock-jwt-token-xyz123',
    user: { username, role: 'user' }
  });
});

app.post('/register', (req, res) => {
  const { username, email, password } = req.body || {};
  if (!username || !email || !password) {
    return res.status(400).json({ error: 'Username, email, and password are required' });
  }
  return res.status(201).json({
    message: 'User registered successfully',
    user: { id: 'user-101', username, email }
  });
});

app.get('/verify', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }
  return res.status(200).json({
    valid: true,
    user: { id: 'user-101', username: 'demo-user', role: 'admin' }
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[Auth Service] Running on port ${PORT}`);
  });
}

module.exports = app;
