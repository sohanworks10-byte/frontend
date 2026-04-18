# Devyntra - DevOps Control Center (Web Application)

<div align="center">

![Devyntra Logo](https://xnlmfbnwyqxownvhsqoz.supabase.co/storage/v1/object/public/files/cropped_circle_image.png)

**Powerful DevOps Management Platform - Now as a Web Application**

[![License](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen.svg)](https://nodejs.org)
[![Status](https://img.shields.io/badge/status-production%20ready-success.svg)]()

[Quick Start](#-quick-start) • [Features](#-features) • [Documentation](#-documentation) • [Deployment](#-deployment)

</div>

---

## 🎉 Now Available as Web Application!

This application has been **successfully converted** from an Electron desktop app to a modern web application. All features, UI/UX, and functionality remain exactly the same!

### Why Web?

- ✅ **No Installation** - Just run and access via browser
- ✅ **Cross-Platform** - Works on any OS with a browser
- ✅ **Easy Updates** - Just refresh the page
- ✅ **Mobile Access** - Use from any device
- ✅ **Lighter** - ~200MB smaller than desktop app
- ✅ **Faster** - Instant startup, no Electron overhead

---

## 🚀 Quick Start

### Option 1: Automated Setup (Recommended)

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

**Windows:**
```bash
setup.bat
```

### Option 2: Manual Setup

```bash
# 1. Install dependencies
npm install

# 2. Build CSS
npm run build:css

# 3. Start server
npm start

# 4. Open browser
# Navigate to: http://localhost:3456
```

That's it! 🎊

---

## ✨ Features

### 🔐 Authentication
- Email/Password login
- Google OAuth
- GitHub OAuth
- Secure session management

### 🖥️ Server Management
- SSH connection support
- Agent-based connections
- Multiple server management
- Real-time status monitoring

### 📁 File Manager
- Browse remote directories
- Upload/download files
- Edit files in-browser
- File permissions management
- Compress/extract archives

### 📊 System Monitoring
- Real-time CPU, RAM, Disk usage
- Service status monitoring
- Process management
- Network statistics
- Custom dashboards

### 🚀 Application Deployment
- PM2 process manager
- Docker container deployment
- systemd service management
- Git-based deployments
- Environment variable management

### 👥 User Management
- Create/delete system users
- Sudo access control
- SSH key management
- User activity monitoring

### 💾 Disk Management
- View disk usage
- Mount/unmount drives
- Partition management
- RAID configuration

### 📦 Package Management
- Install/remove packages
- Update system packages
- Repository management
- Dependency resolution

### 🤖 DevAI Assistant
- AI-powered command suggestions
- Natural language queries
- Automated troubleshooting
- Best practices recommendations

### 🔒 Security
- Audit logging
- Command approval system
- Secret redaction
- Access control
- Security settings

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[QUICKSTART.md](QUICKSTART.md)** | Get started in 3 steps |
| **[README-WEB.md](README-WEB.md)** | Complete technical documentation |
| **[MIGRATION-GUIDE.md](MIGRATION-GUIDE.md)** | Migrating from desktop app |
| **[CONVERSION-SUMMARY.md](CONVERSION-SUMMARY.md)** | Technical conversion details |

---

## 🎯 Usage

### Starting the Server

```bash
npm start
```

Or use the convenience scripts:

**Linux/Mac:**
```bash
./start-web.sh
```

**Windows:**
```bash
start-web.bat
```

### Accessing the Application

Open your browser and navigate to:
```
http://localhost:3456
```

### Changing the Port

```bash
PORT=8080 npm start
```

### Using a Different Backend

```bash
export DEVYNTRA_BACKEND_URL=https://your-backend.com
npm start
```

---

## 🌐 Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Railway

```bash
railway up
```

### Docker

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

```bash
docker build -t devyntra-web .
docker run -p 3456:3456 devyntra-web
```

### Traditional Server

```bash
# On your server
git clone <your-repo>
cd apps/desktop
npm install
npm run build:css

# Run with PM2
npm install -g pm2
pm2 start server.js --name devyntra-web
pm2 save
pm2 startup
```

---

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3456` |
| `DEVYNTRA_BACKEND_URL` | Backend API URL | `https://devyntra-global-20260203.onrender.com` |
| `NODE_ENV` | Environment | `development` |

### Supabase OAuth Setup

1. Go to Supabase Dashboard → Authentication → URL Configuration
2. Add redirect URLs:
   - Development: `http://localhost:3456/auth/callback`
   - Production: `https://yourdomain.com/auth/callback`

---

## 🏗️ Architecture

```
┌──────────────┐      ┌──────────────┐      ┌─────────────┐
│   Browser    │ HTTP │ Express.js   │ HTTP │ Backend API │
│   (Client)   │◄────►│   Server     │◄────►│   / SSH     │
│              │      │              │      │             │
│  - React UI  │      │  - Proxy     │      │  - SSH Ops  │
│  - Supabase  │      │  - Static    │      │  - Deploy   │
│  - Web API   │      │  - Config    │      │  - Monitor  │
└──────────────┘      └──────────────┘      └─────────────┘
```

---

## 🧪 Testing

```bash
# Start development server
npm start

# Open browser to http://localhost:3456

# Test authentication
# Test SSH connection
# Test file operations
# Test deployments
```

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
PORT=8080 npm start
```

### Cannot Connect to Backend
```bash
export DEVYNTRA_BACKEND_URL=https://your-backend.com
npm start
```

### OAuth Not Working
1. Check Supabase redirect URLs
2. Clear browser cache and localStorage
3. Verify Supabase configuration in `server.js`

### CSS Not Loading
```bash
npm run build:css
```

### Session Not Persisting
- Check browser localStorage is enabled
- Verify cookies are not being blocked
- Check browser console for errors

---

## 📱 Browser Compatibility

| Browser | Version | Status |
|---------|---------|--------|
| Chrome | 90+ | ✅ Recommended |
| Firefox | 88+ | ✅ Recommended |
| Safari | 14+ | ✅ Supported |
| Edge | 90+ | ✅ Supported |
| Opera | 76+ | ✅ Supported |

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

ISC License - see LICENSE file for details

---

## 🙏 Acknowledgments

- Built with [Express.js](https://expressjs.com/)
- Authentication by [Supabase](https://supabase.com/)
- UI powered by [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Font Awesome](https://fontawesome.com/)

---

## 📞 Support

- 📖 Check the [documentation](README-WEB.md)
- 🚀 Read the [quick start guide](QUICKSTART.md)
- 🔄 Review the [migration guide](MIGRATION-GUIDE.md)
- 💬 Open an issue for bugs or questions

---

<div align="center">

**Made with ❤️ by the Devyntra Team**

[Website](https://devyntra.com) • [Documentation](README-WEB.md) • [Support](mailto:support@devyntra.com)

</div>
