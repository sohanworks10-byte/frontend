# 🚀 Deployment Guide - Devyntra Web Application

This guide covers multiple deployment options for the Devyntra web application.

## Table of Contents

1. [Local Development](#local-development)
2. [Docker Deployment](#docker-deployment)
3. [Vercel Deployment](#vercel-deployment)
4. [Railway Deployment](#railway-deployment)
5. [Traditional VPS](#traditional-vps)
6. [AWS/Azure/GCP](#cloud-platforms)
7. [Environment Variables](#environment-variables)
8. [SSL/HTTPS Setup](#ssl-https-setup)

---

## Local Development

### Quick Start
```bash
npm install
npm run build:css
npm start
```

### With Custom Port
```bash
PORT=8080 npm start
```

### With Custom Backend
```bash
export DEVYNTRA_BACKEND_URL=https://your-backend.com
npm start
```

---

## Docker Deployment

### Option 1: Docker Compose (Recommended)

```bash
# Build and start
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

### Option 2: Docker CLI

```bash
# Build image
docker build -t devyntra-web .

# Run container
docker run -d \
  --name devyntra-web \
  -p 3456:3456 \
  -e DEVYNTRA_BACKEND_URL=https://your-backend.com \
  --restart unless-stopped \
  devyntra-web

# View logs
docker logs -f devyntra-web

# Stop container
docker stop devyntra-web
docker rm devyntra-web
```

### Docker with Custom Configuration

```bash
docker run -d \
  --name devyntra-web \
  -p 8080:3456 \
  -e PORT=3456 \
  -e NODE_ENV=production \
  -e DEVYNTRA_BACKEND_URL=https://api.example.com \
  -v $(pwd)/data:/app/data \
  --restart unless-stopped \
  devyntra-web
```

---

## Vercel Deployment

### Prerequisites
- Vercel account
- Vercel CLI installed: `npm install -g vercel`

### Steps

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Set Environment Variables**
```bash
vercel env add DEVYNTRA_BACKEND_URL production
```

5. **Deploy to Production**
```bash
vercel --prod
```

### vercel.json Configuration

Create `vercel.json`:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "server.js"
    }
  ],
  "env": {
    "NODE_ENV": "production"
  }
}
```

---

## Railway Deployment

### Prerequisites
- Railway account
- Railway CLI installed

### Steps

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Login**
```bash
railway login
```

3. **Initialize Project**
```bash
railway init
```

4. **Deploy**
```bash
railway up
```

5. **Set Environment Variables**
```bash
railway variables set DEVYNTRA_BACKEND_URL=https://your-backend.com
```

6. **Open in Browser**
```bash
railway open
```

### railway.json Configuration

Create `railway.json`:
```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install && npm run build:css"
  },
  "deploy": {
    "startCommand": "npm start",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

---

## Traditional VPS

### Prerequisites
- Ubuntu 20.04+ or similar Linux distribution
- Root or sudo access
- Domain name (optional)

### Steps

1. **Update System**
```bash
sudo apt update && sudo apt upgrade -y
```

2. **Install Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

3. **Install PM2**
```bash
sudo npm install -g pm2
```

4. **Clone Repository**
```bash
cd /var/www
sudo git clone <your-repo> devyntra
cd devyntra/apps/desktop
```

5. **Install Dependencies**
```bash
sudo npm install
sudo npm run build:css
```

6. **Configure Environment**
```bash
sudo nano .env
```

Add:
```
PORT=3456
DEVYNTRA_BACKEND_URL=https://your-backend.com
NODE_ENV=production
```

7. **Start with PM2**
```bash
sudo pm2 start server.js --name devyntra-web
sudo pm2 save
sudo pm2 startup
```

8. **Configure Nginx (Optional)**
```bash
sudo apt install nginx
sudo nano /etc/nginx/sites-available/devyntra
```

Add:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3456;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/devyntra /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

9. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Cloud Platforms

### AWS (Elastic Beanstalk)

1. **Install EB CLI**
```bash
pip install awsebcli
```

2. **Initialize**
```bash
eb init
```

3. **Create Environment**
```bash
eb create devyntra-web-env
```

4. **Deploy**
```bash
eb deploy
```

5. **Set Environment Variables**
```bash
eb setenv DEVYNTRA_BACKEND_URL=https://your-backend.com
```

### Azure (App Service)

1. **Install Azure CLI**
```bash
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash
```

2. **Login**
```bash
az login
```

3. **Create Resource Group**
```bash
az group create --name devyntra-rg --location eastus
```

4. **Create App Service Plan**
```bash
az appservice plan create --name devyntra-plan --resource-group devyntra-rg --sku B1 --is-linux
```

5. **Create Web App**
```bash
az webapp create --resource-group devyntra-rg --plan devyntra-plan --name devyntra-web --runtime "NODE|18-lts"
```

6. **Deploy**
```bash
az webapp deployment source config-local-git --name devyntra-web --resource-group devyntra-rg
git remote add azure <git-url>
git push azure main
```

### Google Cloud Platform (App Engine)

1. **Create app.yaml**
```yaml
runtime: nodejs18
env: standard
instance_class: F1

handlers:
  - url: /.*
    script: auto
    secure: always

env_variables:
  NODE_ENV: 'production'
  DEVYNTRA_BACKEND_URL: 'https://your-backend.com'
```

2. **Deploy**
```bash
gcloud app deploy
```

---

## Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `3456` |
| `NODE_ENV` | Environment | `production` |

### Optional Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DEVYNTRA_BACKEND_URL` | Backend API URL | `https://devyntra-global-20260203.onrender.com` |

### Setting Environment Variables

**Linux/Mac:**
```bash
export DEVYNTRA_BACKEND_URL=https://your-backend.com
export PORT=8080
```

**Windows:**
```bash
set DEVYNTRA_BACKEND_URL=https://your-backend.com
set PORT=8080
```

**Docker:**
```bash
docker run -e DEVYNTRA_BACKEND_URL=https://your-backend.com devyntra-web
```

**PM2:**
```bash
pm2 start server.js --name devyntra-web --env production
```

---

## SSL/HTTPS Setup

### Let's Encrypt (Free)

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
sudo certbot renew --dry-run
```

### Cloudflare (Free)

1. Add your domain to Cloudflare
2. Update nameservers
3. Enable "Full (strict)" SSL mode
4. Enable "Always Use HTTPS"

### Custom SSL Certificate

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3456;
        # ... other proxy settings
    }
}
```

---

## Monitoring & Maintenance

### PM2 Monitoring

```bash
# View status
pm2 status

# View logs
pm2 logs devyntra-web

# Monitor resources
pm2 monit

# Restart
pm2 restart devyntra-web

# Stop
pm2 stop devyntra-web

# Delete
pm2 delete devyntra-web
```

### Docker Monitoring

```bash
# View logs
docker logs -f devyntra-web

# View stats
docker stats devyntra-web

# Inspect
docker inspect devyntra-web

# Restart
docker restart devyntra-web
```

### Health Checks

The application includes a health check endpoint:
```
GET /api/config
```

Should return:
```json
{
  "backendUrl": "...",
  "supabaseUrl": "...",
  "supabaseAnonKey": "..."
}
```

---

## Troubleshooting

### Port Already in Use
```bash
# Find process using port
sudo lsof -i :3456
# or
sudo netstat -tulpn | grep 3456

# Kill process
sudo kill -9 <PID>
```

### Permission Denied
```bash
# Run with sudo
sudo npm start

# Or change port to > 1024
PORT=8080 npm start
```

### Cannot Connect to Backend
```bash
# Test backend connectivity
curl https://your-backend.com/api/health

# Check environment variable
echo $DEVYNTRA_BACKEND_URL
```

### Out of Memory
```bash
# Increase Node.js memory
NODE_OPTIONS="--max-old-space-size=4096" npm start
```

---

## Backup & Recovery

### Backup Configuration
```bash
# Backup environment variables
cp .env .env.backup

# Backup with PM2
pm2 save
```

### Restore
```bash
# Restore environment
cp .env.backup .env

# Restore PM2
pm2 resurrect
```

---

## Scaling

### Horizontal Scaling (Multiple Instances)

**With PM2:**
```bash
pm2 start server.js -i max --name devyntra-web
```

**With Docker:**
```bash
docker-compose up --scale devyntra-web=3
```

### Load Balancing

**Nginx:**
```nginx
upstream devyntra {
    server localhost:3456;
    server localhost:3457;
    server localhost:3458;
}

server {
    location / {
        proxy_pass http://devyntra;
    }
}
```

---

## Security Best Practices

1. **Use HTTPS** - Always use SSL/TLS in production
2. **Environment Variables** - Never commit secrets to git
3. **Firewall** - Configure UFW or iptables
4. **Updates** - Keep Node.js and dependencies updated
5. **Monitoring** - Set up logging and alerts
6. **Backups** - Regular automated backups
7. **Rate Limiting** - Implement rate limiting for APIs

---

## Support

For deployment issues:
- Check logs: `pm2 logs` or `docker logs`
- Review configuration
- Test backend connectivity
- Check firewall rules
- Verify DNS settings

---

**Happy Deploying! 🚀**
