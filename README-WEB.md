# Devyntra Web Application

This application has been converted from an Electron desktop app to a web application. All functionality remains the same, but now it runs in your browser.

## What Changed

### Removed
- ❌ Electron framework and all desktop-specific code
- ❌ IPC (Inter-Process Communication) between main and renderer processes
- ❌ Native file dialogs (replaced with HTML5 file inputs)
- ❌ Custom protocol handlers (devyntra://)
- ❌ Desktop window management

### Added
- ✅ Express.js web server
- ✅ HTTP API endpoints (replacing IPC)
- ✅ Web-compatible API client
- ✅ Browser-based authentication flow
- ✅ Standard OAuth redirects

### Unchanged
- ✅ All UI/UX remains exactly the same
- ✅ Supabase authentication
- ✅ SSH connection management
- ✅ File operations
- ✅ System monitoring
- ✅ Deployment features
- ✅ DevAI assistant
- ✅ All styling and animations

## Installation

```bash
cd apps/desktop
npm install
```

## Running the Application

### Development Mode
```bash
npm start
```

This will start the web server on `http://localhost:3456`

### Production Mode
```bash
npm run build:css
npm start
```

## Accessing the Application

1. Open your browser
2. Navigate to: `http://localhost:3456`
3. You'll see the authentication page
4. Login with your Supabase credentials
5. Use the application exactly as before!

## Environment Variables

You can customize the backend URL by setting environment variables:

```bash
# Use a different backend
export DEVYNTRA_BACKEND_URL=https://your-backend.com
npm start

# Or use localhost backend
export DEVYNTRA_BACKEND_URL=http://127.0.0.1:4000
npm start
```

## Architecture

### Before (Electron)
```
┌─────────────────────────────────────────┐
│  Electron Desktop App                   │
│  ┌─────────────┐      ┌──────────────┐ │
│  │  Renderer   │ IPC  │ Main Process │ │
│  │  (Browser)  │◄────►│   (Node.js)  │ │
│  └─────────────┘      └──────┬───────┘ │
└────────────────────────────────┼────────┘
                                 │
                                 ▼
                        Backend API / SSH
```

### After (Web)
```
┌──────────────┐      ┌──────────────┐      ┌─────────────┐
│   Browser    │ HTTP │ Express.js   │ HTTP │ Backend API │
│   (Client)   │◄────►│   Server     │◄────►│   / SSH     │
└──────────────┘      └──────────────┘      └─────────────┘
```

## Key Files

- `server.js` - Express web server (replaces main.js)
- `web-api-client.js` - HTTP API client (replaces IPC)
- `auth-web.js` - Web authentication (replaces auth-renderer.js)
- `index.html` - Main dashboard (updated to use web APIs)
- `auth.html` - Authentication page (updated for web)

## Features

All features from the desktop app are preserved:

- 🔐 Supabase Authentication (Email, Google, GitHub)
- 🖥️ SSH Server Management
- 📁 File Manager with upload/download
- 📊 Real-time System Monitoring
- 🚀 Application Deployment (PM2, Docker, systemd)
- 👥 User Management
- 💾 Disk Management
- 📦 Package Management
- 🤖 DevAI Assistant
- 🔒 Security Settings
- 📝 Audit Logging

## Browser Compatibility

- ✅ Chrome/Edge (Recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## Deployment

### Deploy to Vercel/Netlify/Railway

1. Build CSS:
```bash
npm run build:css
```

2. Deploy the entire `apps/desktop` folder

3. Set environment variable:
```
DEVYNTRA_BACKEND_URL=https://your-backend-api.com
```

### Deploy with Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
RUN npm run build:css
EXPOSE 3456
CMD ["npm", "start"]
```

## Troubleshooting

### Port already in use
Change the port in `server.js` or set PORT environment variable:
```bash
PORT=8080 npm start
```

### Authentication not working
1. Check Supabase configuration in server.js
2. Verify OAuth redirect URLs in Supabase dashboard:
   - Add: `http://localhost:3456/auth/callback`
   - Add: `https://yourdomain.com/auth/callback`

### Backend connection issues
1. Verify DEVYNTRA_BACKEND_URL is correct
2. Check network connectivity
3. Ensure backend API is running

## Support

For issues or questions, please refer to the main documentation or contact support.

## License

ISC
