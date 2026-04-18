// Web-compatible authentication (no Electron IPC)
let SUPABASE_URL, SUPABASE_ANON_KEY;

// Load configuration from server
async function loadConfig() {
    try {
        const response = await fetch('/api/config');
        const config = await response.json();
        SUPABASE_URL = config.supabaseUrl;
        SUPABASE_ANON_KEY = config.supabaseAnonKey;
        
        // Initialize Supabase client from CDN
        const { createClient } = window.supabase;
        window.supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        
        console.log('[supabase] auth config loaded', {
            url: SUPABASE_URL,
            anonKeyPrefix: String(SUPABASE_ANON_KEY || '').slice(0, 24),
        });
        
        return window.supabaseClient;
    } catch (e) {
        console.error('[config] Failed to load configuration:', e);
        throw e;
    }
}

// DOM Elements
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const statusMsg = document.getElementById('status-msg');
const btnLogin = document.getElementById('btn-login');
const btnSignup = document.getElementById('btn-signup');

// --- HELPERS ---
function showStatus(msg, type = 'error') {
    statusMsg.innerText = msg;
    statusMsg.classList.remove('hidden', 'bg-red-500/20', 'text-red-300', 'bg-green-500/20', 'text-green-300', 'border-red-500/30', 'border-green-500/30');
    statusMsg.classList.add('border');

    if (type === 'error') {
        statusMsg.classList.add('bg-red-500/20', 'text-red-300', 'border-red-500/30');
    } else {
        statusMsg.classList.add('bg-green-500/20', 'text-green-300', 'border-green-500/30');
    }
}

function setLoading(btn, isLoading, text) {
    if (isLoading) {
        btn.disabled = true;
        btn.dataset.originalText = btn.innerHTML;
        btn.innerHTML = `<i class="fas fa-circle-notch fa-spin"></i>`;
    } else {
        btn.disabled = false;
        btn.innerHTML = btn.dataset.originalText || text;
    }
}

// --- SESSION SYNC ---
async function syncSessionToServer() {
    try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        if (session) {
            await fetch('/api/session/store', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: session.user.id,
                    session: {
                        access_token: session.access_token,
                        refresh_token: session.refresh_token,
                        expires_at: session.expires_at
                    }
                })
            });
            
            // Store in localStorage for client-side access
            localStorage.setItem('devyntra_session', JSON.stringify(session));
            localStorage.setItem('devyntra_access_token', session.access_token);
            
            console.log('[auth-web] Session synced to server and localStorage');
        }
    } catch (e) {
        console.error('[auth-web] Failed to sync session:', e);
    }
}

async function navigateToDashboard() {
    await syncSessionToServer();
    window.location.href = '/index.html';
}

// --- AUTH LOGIC ---
window.addEventListener('DOMContentLoaded', async () => {
    try {
        // Load config and initialize Supabase
        await loadConfig();
        
        const { data: { session } } = await window.supabaseClient.auth.getSession();

        if (session) {
            console.log('[auth-web] Existing session found, redirecting to dashboard');
            await navigateToDashboard();
            return;
        }

        // Handle OAuth callback
        const hash = window.location.hash;
        if (hash && hash.includes('access_token')) {
            console.log('[auth-web] Processing OAuth callback');
            showStatus('Processing authentication...', 'success');
            
            // Supabase will automatically handle the hash
            const { data, error } = await window.supabaseClient.auth.getSession();
            
            if (error) {
                console.error('[auth-web] OAuth callback error:', error);
                showStatus(error.message, 'error');
            } else if (data.session) {
                console.log('[auth-web] OAuth successful');
                await navigateToDashboard();
            }
            return;
        }

        // Setup form handlers
        setupFormHandlers();
        
    } catch (e) {
        console.error('[auth-web] Initialization error:', e);
        showStatus('Failed to initialize authentication', 'error');
    }
});

function setupFormHandlers() {
    // Login Form
    loginForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        setLoading(btnLogin, true);

        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;

        try {
            const { data, error } = await window.supabaseClient.auth.signInWithPassword({
                email,
                password
            });

            if (error) throw error;

            showStatus('Login successful! Redirecting...', 'success');
            await navigateToDashboard();
        } catch (err) {
            console.error('[auth-web] Login error:', err);
            showStatus(err.message || 'Login failed', 'error');
            setLoading(btnLogin, false);
        }
    });

    // Signup Form
    signupForm?.addEventListener('submit', async (e) => {
        e.preventDefault();
        setLoading(btnSignup, true);

        const email = document.getElementById('signup-email').value.trim();
        const password = document.getElementById('signup-password').value;
        const confirmPassword = document.getElementById('signup-confirm-password').value;

        if (password !== confirmPassword) {
            showStatus('Passwords do not match', 'error');
            setLoading(btnSignup, false);
            return;
        }

        try {
            const { data, error } = await window.supabaseClient.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: window.location.origin + '/auth/callback'
                }
            });

            if (error) throw error;

            if (data.user && !data.session) {
                showStatus('Check your email to confirm your account!', 'success');
            } else {
                showStatus('Account created! Redirecting...', 'success');
                await navigateToDashboard();
            }
        } catch (err) {
            console.error('[auth-web] Signup error:', err);
            showStatus(err.message || 'Signup failed', 'error');
        } finally {
            setLoading(btnSignup, false);
        }
    });

    // Google OAuth
    document.getElementById('google-login')?.addEventListener('click', async () => {
        try {
            const { data, error } = await window.supabaseClient.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: window.location.origin + '/auth/callback'
                }
            });

            if (error) throw error;
        } catch (err) {
            console.error('[auth-web] Google OAuth error:', err);
            showStatus(err.message || 'Google login failed', 'error');
        }
    });

    // GitHub OAuth
    document.getElementById('github-login')?.addEventListener('click', async () => {
        try {
            const { data, error } = await window.supabaseClient.auth.signInWithOAuth({
                provider: 'github',
                options: {
                    redirectTo: window.location.origin + '/auth/callback'
                }
            });

            if (error) throw error;
        } catch (err) {
            console.error('[auth-web] GitHub OAuth error:', err);
            showStatus(err.message || 'GitHub login failed', 'error');
        }
    });

    // Tab switching
    document.getElementById('show-signup')?.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('login-container').classList.add('hidden');
        document.getElementById('signup-container').classList.remove('hidden');
        statusMsg.classList.add('hidden');
    });

    document.getElementById('show-login')?.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('signup-container').classList.add('hidden');
        document.getElementById('login-container').classList.remove('hidden');
        statusMsg.classList.add('hidden');
    });
}
