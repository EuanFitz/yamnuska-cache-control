const express = require('express');
const helmet = require('helmet');
const app = express();
const PORT = process.env.PORT || 3000;

const path = require('path');

// Use Helmet for security headers
app.use(helmet());

// Serve static files (images, CSS, JS) with caching
app.use('/static', express.static('public', {
    setHeaders: (res, path) => {
        if (path.endsWith('.css')) {
            res.set('Cache-Control', 'public, max-age=86400, immutable'); // Cache for 24 hours
        }
        if (path.endsWith('.jpg') || path.endsWith('.png')) {
            res.set('Cache-Control', 'public, max-age=2592000, immutable'); // Cache images for 30 days
        }
    }
}));

// Route for the home page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Real-time weather endpoint (no cache due to dynamic content)
app.get('/weather', (req, res) => {
    res.set('Cache-Control', 'no-store'); // No cache for real-time weather data
    res.json({ temperature: '-5°C', conditions: 'Clear skies' });
});

// Ski conditions endpoint (cached for short duration)
app.get('/ski-conditions', (req, res) => {
    res.set('Cache-Control', 'max-age=600'); // Cache for 10 minutes
    res.json({ snow: '15 cm', status: 'Open' });
});

// Event schedule endpoint (cached for 1 day)
app.get('/events', (req, res) => {
    res.set('Cache-Control', 'max-age=86400'); // Cache for 24 hours
    res.json([
        { event: 'Snowboarding competition', date: '2024-12-15' },
        { event: 'Skiing festival', date: '2024-12-20' }
    ]);
});

// Sensitive user profile endpoint (no cache to protect user data)
app.get('/user/profile', (req, res) => {
    res.set('Cache-Control', 'no-store'); // No cache for sensitive user data
    res.json({ username: 'skier123', bookings: 'Booked for 2024-12-18' });
});

// Booking details endpoint (no cache due to sensitive information)
app.get('/user/booking', (req, res) => {
    res.set('Cache-Control', 'no-store'); // No cache for booking data
    res.json({ bookingId: 'XYZ123', liftPasses: 4 });
});

// Live ski conditions endpoint (no cache due to frequently updated information)
app.get('/live-ski-conditions', (req, res) => {
    res.set('Cache-Control', 'no-store'); // No cache live updates
    res.json({ snow: '16 cm', status: 'Open' });
});

// Resort analyitics endpoint (30 seconds)
app.get('/resort-analytics', (req, res) => {
    res.set('Cache-Control', 'max-age=30'); // 30 seconds
    res.json({ review: "is good:)" });
});

// Event schedule endpoint ()
app.get('/event-schedule', (req, res) => {
    res.set('Cache-Control', 'max-age=86400'); // 24 hours
    res.json({ event: "Rail Jam", time:"now"});
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});