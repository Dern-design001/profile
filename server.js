const express = require('express');
const { OAuth2Client } = require('google-auth-library');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// IMPORTANT: Replace with your actual Client ID
const CLIENT_ID = process.env.GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';
const client = new OAuth2Client(CLIENT_ID);

app.use(express.json());
app.use(express.static(path.join(__dirname))); // Serve index.html from root for this demo

// 5. Backend verification endpoint
app.post('/api/auth/google', async (req, res) => {
    const { token } = req.body;

    if (!token) {
        return res.status(400).json({ error: 'Token is required' });
    }

    try {
        // Verify the token with Google's library
        const ticket = await client.verifyIdToken({
            idToken: token,
            audience: CLIENT_ID,
        });

        const payload = ticket.getPayload();
        
        // Log user info (for demonstration)
        console.log('User Verified:', payload.name, payload.email);

        // Here you would typically find or create a user in your database
        // and create a session/JWT for your own application
        
        res.status(200).json({
            success: true,
            name: payload.name,
            email: payload.email,
            picture: payload.picture,
            sub: payload.sub // Unique Google ID
        });

    } catch (error) {
        console.error('Verification Error:', error);
        res.status(401).json({ error: 'Invalid token' });
    }
});

app.listen(PORT, () => {
    console.log(`\n🚀 Server running at http://localhost:${PORT}`);
    console.log(`📝 Don't forget to set your CLIENT_ID in index.html and server.js\n`);
});
