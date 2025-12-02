require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'messages.json');

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Ensure data file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([] , null, 2));
}

// Helper to read/write messages
function readMessages() {
  try {
    const raw = fs.readFileSync(DATA_FILE);
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}
function writeMessages(msgs) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(msgs, null, 2));
}

// Public API: contact form POST
app.post('/api/contact', (req, res) => {
  const { name, email, phone, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email and message are required' });
  }
  const msgs = readMessages();
  const entry = {
    id: Date.now(),
    name,
    email,
    phone: phone || '',
    message,
    receivedAt: new Date().toISOString()
  };
  msgs.unshift(entry);
  writeMessages(msgs);
  return res.json({ ok: true, entry });
});

// Basic auth middleware for admin endpoints
function basicAuth(req, res, next) {
  const auth = req.headers['authorization'];
  const ADMIN_USER = process.env.ADMIN_USER || 'admin';
  const ADMIN_PASS = process.env.ADMIN_PASS || 'password';
  if (!auth || !auth.startsWith('Basic ')) {
    res.set('WWW-Authenticate', 'Basic realm="Ulinzi Admin"');
    return res.status(401).send('Authentication required.');
  }
  const credentials = Buffer.from(auth.split(' ')[1], 'base64').toString('utf8');
  const [user, pass] = credentials.split(':');
  if (user === ADMIN_USER && pass === ADMIN_PASS) return next();
  res.set('WWW-Authenticate', 'Basic realm="Ulinzi Admin"');
  return res.status(401).send('Invalid credentials.');
}

// Admin: JSON messages (protected)
app.get('/api/messages', basicAuth, (req, res) => {
  const msgs = readMessages();
  res.json(msgs);
});

// Admin HTML dashboard (protected)
app.get('/admin', basicAuth, (req, res) => {
  const htmlPath = path.join(__dirname, 'public', 'admin.html');
  res.sendFile(htmlPath);
});

// Fallback
app.use((req, res) => {
  res.status(404).send('Not found');
});

app.listen(PORT, ()=> {
  console.log(`Ulinzi Complex app listening on port ${PORT}`);
});
