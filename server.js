const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const https = require('https');
const http = require('http');

// For making backend API calls
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
const PORT = process.env.PORT || 3456;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

// Serve static files
app.use(express.static(__dirname));
app.use('/dist', express.static(path.join(__dirname, 'dist')));

// Serve favicon
app.get('/favicon.ico', (req, res) => {
    const iconPath = path.join(__dirname, 'icon.png');
    if (fs.existsSync(iconPath)) {
        res.sendFile(iconPath);
    } else {
        res.status(204).end(); // No content
    }
});


// Configuration
const DESKTOP_BACKEND_BASE_URL = process.env.DEVYNTRA_BACKEND_URL || 
    process.env.BACKEND_URL || 
    'https://devyntra-global-20260203.onrender.com';

const SUPABASE_URL = 'https://psnrofnlgpqkfprjrbnm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBzbnJvZm5sZ3Bxa2ZwcmpyYm5tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwNDYyMzksImV4cCI6MjA4MzYyMjIzOX0.oYlLKiEI7cO03H4IGyMV0r2HqJYo30tadfnl-XZZZMI';

// Security settings storage (in-memory for web, can be moved to backend)
const DEFAULT_SECURITY_SETTINGS = {
    devai: {
        storageMode: 'minimal_cloud',
        retentionDays: 14,
        redactSecrets: true,
        readOnlyMode: true,
        requireManualApproval: true,
        allowlist: [],
        denylist: [
            'rm -rf /',
            'mkfs',
            'dd if=',
            'curl | bash',
            'wget | sh',
            'chmod 777',
            'chown -R',
            'useradd',
            'passwd',
            'iptables',
            'ufw disable',
        ],
    },
    selfHost: {
        enabled: false,
        supabaseUrl: '',
        supabaseAnonKey: '',
    },
    meta: {
        schemaVersion: 1,
        acceptedDisclaimer: false,
    },
};

// In-memory storage (replace with database in production)
let securitySettings = { ...DEFAULT_SECURITY_SETTINGS };
let sessionStore = {};

// API Routes
app.get('/api/config', (req, res) => {
    res.json({
        backendUrl: DESKTOP_BACKEND_BASE_URL,
        supabaseUrl: SUPABASE_URL,
        supabaseAnonKey: SUPABASE_ANON_KEY
    });
});

// Test endpoint
app.get('/api/test', (req, res) => {
    res.json({ 
        success: true, 
        message: 'Server is running!',
        endpoints: [
            '/api/config',
            '/api/test',
            '/api/agent/enroll (POST)',
            '/api/security/settings',
            '/api/ssh/* (POST)'
        ]
    });
});

// Proxy all SSH/backend requests to the actual backend
app.post('/api/ssh/*', async (req, res) => {
    try {
        const endpoint = req.path.replace('/api/ssh/', '');
        const token = req.headers.authorization?.replace('Bearer ', '');
        
        const response = await fetch(`${DESKTOP_BACKEND_BASE_URL}/api/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

// Proxy agent enrollment to Railway backend
app.post('/api/agent/enroll', async (req, res) => {
    console.log('[server] Agent enroll request received');
    try {
        const token = req.headers.authorization?.replace('Bearer ', '');
        
        // Agent enrollment goes to Railway backend
        const railwayBackend = 'https://devyntra-backend-api-production.up.railway.app';
        
        console.log('[server] Proxying to Railway backend:', `${railwayBackend}/api/agents/enroll`);
        
        const response = await fetch(`${railwayBackend}/api/agents/enroll`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                ...(token && { 'Authorization': `Bearer ${token}` })
            },
            body: JSON.stringify(req.body)
        });

        const data = await response.json();
        res.status(response.status).json(data);
    } catch (e) {
        console.error('[agent:enroll] Error:', e);
        res.status(500).json({ success: false, error: e.message });
    }
});

app.get('/api/security/settings', (req, res) => {
    res.json({ success: true, settings: securitySettings });
});

app.post('/api/security/settings', (req, res) => {
    try {
        securitySettings = { ...securitySettings, ...req.body };
        res.json({ success: true, settings: securitySettings });
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

app.post('/api/session/store', (req, res) => {
    try {
        const { userId, session } = req.body;
        if (userId && session) {
            sessionStore[userId] = session;
        }
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

app.get('/api/session/:userId', (req, res) => {
    try {
        const session = sessionStore[req.params.userId];
        res.json({ success: true, session: session || null });
    } catch (e) {
        res.status(500).json({ success: false, error: e.message });
    }
});

// OAuth callback handler
app.get('/auth/callback', (req, res) => {
    // Redirect to auth.html with hash parameters
    const hash = req.url.split('#')[1] || '';
    const query = req.url.split('?')[1]?.split('#')[0] || '';
    res.redirect(`/auth.html${query ? '?' + query : ''}${hash ? '#' + hash : ''}`);
});

// Serve HTML pages
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'auth.html'));
});

app.get('/auth.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'auth.html'));
});

app.get('/index.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/monitoring-standalone.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'monitoring-standalone.html'));
});

app.get('/splash.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'splash.html'));
});

app.get('/test.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'test.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║   🚀 Devyntra Web Application Server                     ║
║                                                           ║
║   Server running at: http://localhost:${PORT}            ║
║   Backend API: ${DESKTOP_BACKEND_BASE_URL}
║                                                           ║
║   Open your browser and navigate to:                     ║
║   👉 http://localhost:${PORT}                            ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
    `);
});
