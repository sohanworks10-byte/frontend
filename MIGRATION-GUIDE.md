# 📦 Migration Guide: Desktop → Web Application

## Overview

This guide helps you transition from the Electron desktop app to the new web application. Don't worry - all your data and functionality remain intact!

## What Happened?

Your Devyntra desktop application has been converted to run in a web browser. This means:

- ✅ No more desktop app installation needed
- ✅ Access from any device with a browser
- ✅ Easier updates (just refresh!)
- ✅ Same UI/UX you're familiar with
- ✅ All features preserved

## Migration Steps

### 1. Backup Your Data (Optional)

If you had any local settings in the desktop app, they were stored in:

**Windows:**
```
C:\Users\<YourName>\AppData\Roaming\devyntra-software\
```

**Mac:**
```
~/Library/Application Support/devyntra-software/
```

**Linux:**
```
~/.config/devyntra-software/
```

These files are no longer needed, but you can keep them as backup.

### 2. Uninstall Desktop App (Optional)

You can safely uninstall the old Electron desktop app:

**Windows:**
- Settings → Apps → Devyntra → Uninstall

**Mac:**
- Drag Devyntra.app to Trash

**Linux:**
```bash
sudo apt remove devyntra  # or your package manager
```

### 3. Install Web Version

```bash
cd apps/desktop
npm install
npm run build:css
npm start
```

### 4. Access in Browser

Open: `http://localhost:3456`

### 5. Login Again

Use the same Supabase credentials you used before. All your:
- Server connections
- Saved configurations
- Deployment settings
- User preferences

...are stored in the backend and will be available immediately!

## Feature Comparison

| Feature | Desktop App | Web App | Notes |
|---------|-------------|---------|-------|
| Authentication | ✅ | ✅ | Same Supabase auth |
| SSH Connections | ✅ | ✅ | Identical functionality |
| File Manager | ✅ | ✅ | HTML5 file inputs instead of native dialogs |
| System Monitoring | ✅ | ✅ | Real-time updates work the same |
| Deployments | ✅ | ✅ | All deployment types supported |
| DevAI Assistant | ✅ | ✅ | Same AI capabilities |
| Security Settings | ✅ | ✅ | Now stored server-side |
| Auto-updates | ✅ | ✅ | Just refresh browser! |
| Offline Mode | ✅ | ⚠️ | Requires internet connection |
| System Tray | ✅ | ❌ | Not applicable for web |
| Custom Protocol | ✅ | ❌ | Uses standard HTTP redirects |

## Behavioral Changes

### File Operations

**Before (Desktop):**
- Native file picker dialog
- Direct filesystem access

**After (Web):**
- HTML5 file input
- Upload/download through browser

### OAuth Redirects

**Before (Desktop):**
```
devyntra://auth/callback
```

**After (Web):**
```
http://localhost:3456/auth/callback
```

Update your Supabase OAuth settings accordingly.

### Local Storage

**Before (Desktop):**
- Stored in app data directory
- Persistent across sessions

**After (Web):**
- Stored in browser localStorage
- Persistent per browser
- Can be cleared by browser

## Advantages of Web Version

### 1. **No Installation Required**
Just run `npm start` and open browser

### 2. **Cross-Platform**
Works on any OS with a browser

### 3. **Easy Updates**
```bash
git pull
npm install
npm start
```

### 4. **Multiple Instances**
Open multiple tabs for different servers

### 5. **Mobile Access**
Access from phone/tablet using your computer's IP

### 6. **Easier Deployment**
Deploy to any web hosting service

### 7. **Smaller Footprint**
No Electron overhead (~200MB saved)

## Common Questions

### Q: Will my saved servers still work?
**A:** Yes! All server configurations are stored in the backend database and will load automatically when you login.

### Q: Can I still use keyboard shortcuts?
**A:** Yes! All keyboard shortcuts work the same in the browser.

### Q: What about security?
**A:** The web version uses the same security measures:
- HTTPS encryption
- Supabase authentication
- Secure token storage
- Same backend API

### Q: Can I run it on a server?
**A:** Absolutely! Deploy to any Node.js hosting:
- Vercel
- Railway
- Heroku
- DigitalOcean
- Your own VPS

### Q: Do I need to keep the terminal open?
**A:** For local development, yes. For production, use PM2 or Docker to run in background.

### Q: Can I still use it offline?
**A:** The web version requires internet to connect to the backend API. However, you can deploy both frontend and backend locally for offline use.

## Troubleshooting

### Issue: "Cannot find module 'electron'"
**Solution:** This is expected! The web version doesn't use Electron. Make sure you're running `npm start` (not `electron .`)

### Issue: "Port 3456 already in use"
**Solution:** 
```bash
PORT=8080 npm start
```

### Issue: "OAuth redirect mismatch"
**Solution:** Update Supabase OAuth redirect URLs to include:
```
http://localhost:3456/auth/callback
```

### Issue: "Session not persisting"
**Solution:** Check browser localStorage is enabled and not being cleared

### Issue: "File upload not working"
**Solution:** Check browser file size limits and ensure backend is accessible

## Rollback (If Needed)

If you need to go back to the desktop version:

1. Checkout the previous commit:
```bash
git checkout <commit-before-conversion>
```

2. Reinstall Electron dependencies:
```bash
npm install
```

3. Run desktop app:
```bash
npm start
```

## Getting Help

- 📖 Read `README-WEB.md` for full documentation
- 🚀 Check `QUICKSTART.md` for quick setup
- 🐛 Open browser console (F12) for error messages
- 💬 Contact support with any issues

## Feedback

We'd love to hear your thoughts on the web version! Please share:
- What you like
- What could be improved
- Any bugs or issues

---

**Welcome to the new web-based Devyntra! 🎉**
