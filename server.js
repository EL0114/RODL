const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());
app.use(bodyParser.json());

const users = {};      // { username: passwordHash }
const qrLogins = {};   // { token: { username, success, expiresAt } }

// Registration endpoint
app.post('/register', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password || typeof username !== 'string' || typeof password !== 'string' || username.length < 3 || password.length < 6) {
        return res.status(400).json({ error: 'Invalid username or password (min 3/6 chars)' });
    }

    if (!/^[a-zA-Z0-9]+$/.test(username)) {
        return res.status(400).json({ error: 'Username can only contain letters and numbers.' });
    }

    if (users[username]) {
        return res.status(400).json({ error: 'Username already exists' });
    }

    const hash = await bcrypt.hash(password, 10);
    users[username] = hash;
    res.json({ success: true });
});

// Login endpoint
app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    const hash = users[username];
    
    if (!hash) return res.status(400).json({ error: 'Invalid credentials' });

    const match = await bcrypt.compare(password, hash);
    if (!match) return res.status(400).json({ error: 'Invalid credentials' });

    res.json({ success: true, username });
});

// Generate QR token endpoint
app.post('/qr-generate', (req, res) => {
    const { username } = req.body;
    const token = uuidv4();

    // Token expires in 5 minutes
    const expiresAt = Date.now() + 5 * 60 * 1000;

    qrLogins[token] = { username: username || null, success: false, expiresAt };

    // Cleanup automatically after expiration
    setTimeout(() => {
        delete qrLogins[token];
    }, 5 * 60 * 1000);

    res.json({ token });
});

// Polling endpoint for QR login status
app.get('/qr-login-status', (req, res) => {
    const { token } = req.query;
    const login = qrLogins[token];

    if (login && login.success && Date.now() < login.expiresAt) {
        res.json({ success: true, username: login.username });
        delete qrLogins[token];
    } else {
        res.json({ success: false });
    }
});

// Simulate a mobile app scanning the QR and confirming login
app.post('/qr-login-confirm', (req, res) => {
    const { token } = req.body;
    const login = qrLogins[token];

    if (login && Date.now() < login.expiresAt) {
        login.success = true;
        res.json({ success: true, username: login.username });
    } else {
        res.status(400).json({ error: 'Invalid or expired token' });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
