require('dotenv').config();
const express = require('express');
const https = require('https');
const fs = require('fs');
const rateLimit = require('express-rate-limit');
const path = require('path');

const userRoutes = require('./routes/user');
const logger = require('./middleware/logger');
const auth = require('./middleware/auth');
const errorHandler = require('./middleware/errorHandler');
const logStore = require('./utils/logStore');

const app = express();
const port = process.env.PORT || 3000;

// Security: Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: { message: 'Too many requests, please try again later.' }
});
app.use(limiter);

// Middleware
app.use(express.json());

// Serve static files (UI) - BEFORE Auth so the page loads
app.use(express.static(path.join(__dirname, 'public')));

// Logger (Logs all requests)
app.use(logger);

// Apply Auth Middleware globally for API routes
// We exclude the root '/' if we want to serve index.html, but express.static handles that.
// However, we want to protect /users and /logs.
app.use((req, res, next) => {
    // Allow static files (already handled) but just in case
    if (req.path === '/' || req.path === '/index.html' || req.path.startsWith('/css') || req.path.startsWith('/js')) {
        return next();
    }
    auth(req, res, next);
});

// Routes
app.use('/users', userRoutes);

// Logs Endpoint
app.get('/logs', (req, res) => {
    res.json(logStore.getLogs());
});

// Restart Endpoint
app.post('/restart', (req, res) => {
    auth(req, res, () => {
        res.json({ message: 'Server restarting...' });
        // Allow response to be sent before exiting
        setTimeout(() => {
            process.exit(1); // Exit with error code to trigger restart if managed by a process manager
        }, 1000);
    });
});

// Error Handler (must be last)
app.use(errorHandler);

// HTTPS Server
try {
    const httpsOptions = {
        key: fs.readFileSync('key.pem'),
        cert: fs.readFileSync('cert.pem')
    };

    https.createServer(httpsOptions, app).listen(port, () => {
        console.log(`Secure Server running at https://localhost:${port}`);
    });
} catch (error) {
    console.error('Failed to start HTTPS server:', error.message);
    console.log('Falling back to HTTP...');
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}
