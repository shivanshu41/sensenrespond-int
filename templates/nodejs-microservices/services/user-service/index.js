const express = require('express');

const app = express();
const PORT = process.env.PORT || 4002;

app.use(express.json());

const users = [
  { id: '1', username: 'alice', email: 'alice@example.com', role: 'admin' },
  { id: '2', username: 'bob', email: 'bob@example.com', role: 'user' }
];

// Health Check Endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', service: 'user-service' });
});

// Profile Endpoint
app.get('/profile', (req, res) => {
  const userId = req.query.id || '1';
  const user = users.find(u => u.id === userId) || users[0];
  return res.status(200).json({ user });
});

// User List Endpoint
app.get('/list', (req, res) => {
  return res.status(200).json({ users, total: users.length });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`[User Service] Running on port ${PORT}`);
  });
}

module.exports = app;
