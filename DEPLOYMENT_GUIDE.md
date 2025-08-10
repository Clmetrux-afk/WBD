# Healthcare Report Analyzer - Deployment Guide

## 🚀 Supported Deployment Platforms

This application is optimized for deployment platforms that support **up to 10MB file uploads**:

### 1. **Fly.io** (Recommended)
- **File Size Limit**: 10MB+
- **Free Tier**: Available
- **Features**: Global edge deployment, auto-scaling, HTTPS, custom domains
- **Setup**: See `deploy-fly.js`

### 2. **Render**
- **File Size Limit**: 10MB+
- **Free Tier**: Available
- **Features**: Auto-deployment, HTTPS, custom domains
- **Setup**: See `deploy-render.js`

### 3. **Railway**
- **File Size Limit**: 10MB+
- **Free Tier**: Available
- **Features**: Easy deployment, environment variables
- **Setup**: Connect GitHub repository

### 4. **Heroku**
- **File Size Limit**: 10MB+
- **Paid**: Starting at $7/month
- **Features**: Mature platform, extensive add-ons
- **Setup**: Use Heroku CLI

## 📋 Pre-Deployment Checklist

### ✅ Code Changes Made
- [x] Removed Vercel-specific configurations
- [x] Increased file size limits to 10MB
- [x] Updated server configuration
- [x] Removed Vercel deployment files

### ✅ File Size Limits Updated
- **Frontend**: 10MB file size limit
- **Backend**: 10MB file size limit
- **Multer**: 10MB file size limit
- **Express**: 10MB body parser limit

## 🔧 Environment Variables

Set these environment variables in your deployment platform:

```env
NODE_ENV=production
PORT=10000
CORS_ORIGIN=https://your-app-domain.com
GOOGLE_APPLICATION_CREDENTIALS={"your":"service-account-json"}
PROJECT_ID=your-gcp-project-id
LOCATION=us-central1
```

## 🚀 Quick Deployment (Fly.io)

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Remove Vercel config, add 10MB support"
   git push origin main
   ```

2. **Deploy on Fly.io**:
   - Install Fly CLI: `curl -L https://fly.io/install.sh | sh`
   - Login: `fly auth login`
   - Launch app: `fly launch`
   - Set secrets:
     ```bash
     fly secrets set GOOGLE_APPLICATION_CREDENTIALS="your-service-account-json"
     fly secrets set PROJECT_ID="your-gcp-project-id"
     fly secrets set LOCATION="us-central1"
     ```
   - Deploy: `fly deploy`

3. **Test Your Deployment**:
   - Health check: `https://healthcare-report-analyzer.fly.dev/health`
   - Main app: `https://healthcare-report-analyzer.fly.dev`

## 🔍 Health Check Endpoints

- **Health**: `GET /health`
- **Supported Formats**: `GET /api/supported-formats`
- **File Upload**: `POST /api/analyze`

## 📁 Project Structure

```
healthcare-report-analyzer/
├── backend/
│   ├── server.js              # Main server (10MB support)
│   ├── routes/
│   │   └── analyzeRoute.js    # File upload routes (10MB)
│   └── analyze-advanced.js    # AI analysis logic
├── frontend/
│   ├── index.html             # Main interface
│   ├── script.js              # Frontend logic (10MB limit)
│   ├── style.css              # Styling
│   └── assets/logos/          # Healthcare partner logos
├── package.json               # Dependencies
├── fly.toml                  # Fly.io configuration
├── Dockerfile                # Docker configuration
└── DEPLOYMENT_GUIDE.md       # This file
```

## 🏥 Features After Deployment

- ✅ **10MB File Upload Support**
- ✅ **Healthcare Partner Logos**
- ✅ **Medical Trust Indicators**
- ✅ **AI-Powered Analysis**
- ✅ **Professional UI/UX**
- ✅ **HIPAA Compliance Indicators**

## 🔒 Security Features

- File type validation
- File size limits
- CORS protection
- Input sanitization
- Error handling
- Health monitoring

## 📞 Support

For deployment issues:
1. Check the platform's documentation
2. Verify environment variables
3. Check health endpoint: `/health`
4. Review server logs

---

**Note**: This application is now optimized for Fly.io's global edge deployment and supports up to 10MB file uploads.
