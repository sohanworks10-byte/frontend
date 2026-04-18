# 🔧 Troubleshooting Guide

## Common Errors and Solutions

### ❌ Error: "Identifier 'supabase' has already been declared"

**Cause:** Variable conflict in the code.

**Solution:** This has been fixed in the latest version. Make sure you have the updated files. If you still see this error:

1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
3. Restart the server

---

### ❌ Error: "ipcRenderer is not defined"

**Cause:** The web API compatibility layer wasn't loaded properly.

**Solution:** 
1. Make sure `web-api-client.js` is loaded in `index.html`
2. Check browser console for any loading errors
3. Verify the file exists in the apps/desktop folder
4. Hard refresh the browser (Ctrl+Shift+R)

---

### ❌ Error: "process is not defined"

**Cause:** Browser doesn't have Node.js `process` object.

**Solution:** This has been fixed with a polyfill. If you still see this:

1. Clear browser cache
2. Hard refresh (Ctrl+Shift+R)
3. Check that the polyfill script is in `index.html` head section

---

### ❌ Error: "Failed to load resource: 404 (favicon.ico)"

**Cause:** Missing favicon file.

**Solution:** This is a minor warning and doesn't affect functionality. To fix:

1. The server now handles this automatically
2. Or download an icon and save as `icon.png` in apps/desktop
3. Or ignore it - it's just a cosmetic issue

---

### ❌ Error: "Cannot GET /"

**Cause:** Server not running or wrong URL.

**Solution:**
```bash
# Make sure server is running
npm start

# Check the correct URL
http://localhost:3456
```

---

### ❌ Error: "Port 3456 already in use"

**Cause:** Another process is using port 3456.

**Solution:**
```bash
# Option 1: Use a different port
PORT=8080 npm start

# Option 2: Kill the process using the port (Windows)
netstat -ano | findstr :3456
taskkill /PID <PID> /F

# Option 2: Kill the process using the port (Linux/Mac)
lsof -ti:3456 | xargs kill -9
```

---

### ❌ Error: "Cannot connect to backend"

**Cause:** Backend URL is incorrect or backend is down.

**Solution:**
```bash
# Check backend URL in server.js
# Or set custom backend URL
export DEVYNTRA_BACKEND_URL=https://your-backend.com
npm start

# Test backend connectivity
curl https://your-backend.com/api/health
```

---

### ❌ Error: "Authentication failed"

**Cause:** Supabase configuration issue or OAuth redirect mismatch.

**Solution:**

1. **Check Supabase Configuration:**
   - Verify `SUPABASE_URL` in `server.js`
   - Verify `SUPABASE_ANON_KEY` in `server.js`

2. **Update OAuth Redirect URLs:**
   - Go to Supabase Dashboard
   - Navigate to Authentication → URL Configuration
   - Add: `http://localhost:3456/auth/callback`
   - Add: `https://yourdomain.com/auth/callback` (for production)

3. **Clear Browser Data:**
   - Clear cookies and localStorage
   - Try incognito/private mode

---

### ❌ Error: "CSS not loading" or "Styles missing"

**Cause:** Tailwind CSS not built.

**Solution:**
```bash
npm run build:css
```

If that doesn't work:
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
npm run build:css
```

---

### ❌ Error: "Module not found"

**Cause:** Dependencies not installed.

**Solution:**
```bash
npm install
```

---

### ❌ Error: "Session not persisting"

**Cause:** Browser localStorage disabled or being cleared.

**Solution:**

1. **Check Browser Settings:**
   - Enable cookies and site data
   - Disable "Clear cookies on exit"
   - Check if localStorage is enabled

2. **Test localStorage:**
   Open browser console (F12) and run:
   ```javascript
   localStorage.setItem('test', 'value');
   console.log(localStorage.getItem('test'));
   ```

3. **Try Different Browser:**
   - Test in Chrome/Firefox
   - Disable browser extensions
   - Try incognito mode

---

### ❌ Error: "CORS policy blocked"

**Cause:** Cross-origin request blocked.

**Solution:**

1. **Check server.js has CORS enabled:**
   ```javascript
   app.use(cors());
   ```

2. **Restart server:**
   ```bash
   npm start
   ```

3. **Check backend CORS settings**

---

### ❌ Error: "WebSocket connection failed"

**Cause:** WebSocket not supported or blocked.

**Solution:**

1. This is expected - the web version uses HTTP polling instead
2. Ignore this warning - it doesn't affect functionality
3. Or implement WebSocket support in server.js if needed

---

## Browser-Specific Issues

### Chrome/Edge

**Issue:** Extensions blocking requests

**Solution:**
- Disable ad blockers
- Disable privacy extensions
- Try incognito mode

### Firefox

**Issue:** Strict tracking protection

**Solution:**
- Click shield icon in address bar
- Disable "Enhanced Tracking Protection" for localhost
- Or use standard protection mode

### Safari

**Issue:** Strict cookie policy

**Solution:**
- Safari → Preferences → Privacy
- Uncheck "Prevent cross-site tracking"
- Or use Chrome/Firefox for development

---

## Development Issues

### Hot Reload Not Working

**Solution:**
The web version doesn't have hot reload. To see changes:
1. Save your files
2. Refresh browser (F5 or Ctrl+R)

### Changes Not Appearing

**Solution:**
```bash
# Hard refresh
Ctrl+Shift+R (Windows/Linux)
Cmd+Shift+R (Mac)

# Or clear cache
Ctrl+Shift+Delete
```

### Server Crashes on Start

**Solution:**
```bash
# Check for syntax errors
node server.js

# Check Node.js version
node --version  # Should be 16+

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## Production Issues

### 502 Bad Gateway

**Cause:** Server not running or crashed.

**Solution:**
```bash
# Check if server is running
pm2 status

# Restart server
pm2 restart devyntra-web

# Check logs
pm2 logs devyntra-web
```

### 504 Gateway Timeout

**Cause:** Server taking too long to respond.

**Solution:**
1. Check server resources (CPU, RAM)
2. Check backend API response time
3. Increase timeout in nginx/proxy config

### SSL Certificate Error

**Cause:** Invalid or expired SSL certificate.

**Solution:**
```bash
# Renew Let's Encrypt certificate
sudo certbot renew

# Or force renewal
sudo certbot renew --force-renewal

# Restart nginx
sudo systemctl restart nginx
```

---

## Debugging Tips

### Enable Verbose Logging

Add to server.js:
```javascript
app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
});
```

### Check Browser Console

1. Open DevTools (F12)
2. Go to Console tab
3. Look for errors (red text)
4. Check Network tab for failed requests

### Check Server Logs

```bash
# If using npm start
# Logs appear in terminal

# If using PM2
pm2 logs devyntra-web

# If using Docker
docker logs devyntra-web
```

### Test API Endpoints

```bash
# Test config endpoint
curl http://localhost:3456/api/config

# Test with authentication
curl -H "Authorization: Bearer YOUR_TOKEN" \
     http://localhost:3456/api/ssh/connect
```

---

## Getting More Help

If none of these solutions work:

1. **Check Documentation:**
   - README.md
   - QUICKSTART.md
   - DEPLOYMENT.md

2. **Gather Information:**
   - Browser console errors (F12)
   - Server terminal output
   - Network requests (DevTools → Network)
   - Node.js version (`node --version`)
   - npm version (`npm --version`)

3. **Create Issue:**
   - Include error messages
   - Include steps to reproduce
   - Include environment details
   - Include relevant logs

---

## Quick Fixes Checklist

- [ ] Clear browser cache
- [ ] Hard refresh (Ctrl+Shift+R)
- [ ] Restart server
- [ ] Check Node.js version (16+)
- [ ] Run `npm install`
- [ ] Run `npm run build:css`
- [ ] Check port 3456 is available
- [ ] Check backend URL is correct
- [ ] Check Supabase configuration
- [ ] Try different browser
- [ ] Try incognito mode
- [ ] Check browser console for errors
- [ ] Check server terminal for errors

---

**Still having issues? Check the documentation or open an issue with details!**
