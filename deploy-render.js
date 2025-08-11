#!/usr/bin/env node

/**
 * Render Deployment Configuration
 * 
 * Render supports:
 * - Up to 10MB file uploads
 * - Node.js applications
 * - Custom environment variables
 * - Automatic HTTPS
 * - Custom domains
 */

const fs = require('fs');
const path = require('path');

console.log('🚀 Render Deployment Configuration\n');

// Create render.yaml configuration
const renderConfig = `services:
  - type: web
    name: healthcare-report-analyzer
    env: node
    plan: starter
     buildCommand: npm install
     startCommand: node backend/server.js
    envVars:
      - key: NODE_ENV
        value: production
       # Render sets PORT automatically; do not override
      - key: CORS_ORIGIN
        value: https://your-app-name.onrender.com
    healthCheckPath: /health
    autoDeploy: true

  - type: env
    name: google-cloud-credentials
    envVars:
      - key: GOOGLE_APPLICATION_CREDENTIALS
        sync: false
      - key: PROJECT_ID
        sync: false
      - key: LOCATION
        value: us-central1`;

fs.writeFileSync('render.yaml', renderConfig);

console.log('✅ Created render.yaml configuration file');
console.log('\n📋 Deployment Steps:');
console.log('1. Push your code to GitHub');
console.log('2. Go to https://render.com');
console.log('3. Connect your GitHub repository');
console.log('4. Create a new Web Service');
console.log('5. Select your repository');
console.log('6. Configure environment variables:');
console.log('   - GOOGLE_APPLICATION_CREDENTIALS (paste your service account JSON)');
console.log('   - PROJECT_ID (your Google Cloud project ID)');
console.log('   - LOCATION (us-central1)');
console.log('7. Deploy!');
console.log('\n🔧 Features:');
console.log('✅ Supports up to 10MB file uploads');
console.log('✅ Automatic HTTPS');
console.log('✅ Custom domains');
console.log('✅ Environment variable management');
console.log('✅ Health checks');
console.log('✅ Auto-deployment from GitHub');
console.log('\n🌐 Your app will be available at: https://your-app-name.onrender.com');
