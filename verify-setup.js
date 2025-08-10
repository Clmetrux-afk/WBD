const fs = require('fs');
const path = require('path');

console.log('🔍 Verifying Google Cloud Setup...\n');

// Check if service account file exists and has proper format
function checkServiceAccount() {
  const serviceAccountPath = './backend/service-account.json';
  
  if (!fs.existsSync(serviceAccountPath)) {
    console.log('❌ Service account file not found');
    return false;
  }

  try {
    const serviceAccount = JSON.parse(fs.readFileSync(serviceAccountPath, 'utf8'));
    
    // Check if it's a placeholder or real credentials
    if (serviceAccount.private_key === '-----BEGIN PRIVATE KEY-----\nYOUR_PRIVATE_KEY_HERE\n-----END PRIVATE KEY-----\n') {
      console.log('❌ Service account file still contains placeholder credentials');
      console.log('   Please replace with your actual Google Cloud credentials');
      return false;
    }

    // Check if project ID matches
    if (serviceAccount.project_id !== 'web-based-development-464313') {
      console.log('⚠️  Project ID mismatch');
      console.log(`   Expected: web-based-development-464313`);
      console.log(`   Found: ${serviceAccount.project_id}`);
    }

    console.log('✅ Service account file configured');
    return true;
  } catch (error) {
    console.log('❌ Invalid JSON in service account file');
    return false;
  }
}

// Check environment variables
function checkEnvironment() {
  const envPath = './.env';
  
  if (!fs.existsSync(envPath)) {
    console.log('❌ .env file not found');
    return false;
  }

  const envContent = fs.readFileSync(envPath, 'utf8');
  
  if (envContent.includes('PROJECT_ID=web-based-development-464313')) {
    console.log('✅ Environment variables configured');
    return true;
  } else {
    console.log('❌ Environment variables not properly configured');
    return false;
  }
}

// Check if server is running
function checkServer() {
  const { exec } = require('child_process');
  
  return new Promise((resolve) => {
    exec('netstat -an | findstr :3000', (error, stdout) => {
      if (stdout.includes('LISTENING')) {
        console.log('✅ Server is running on port 3000');
        resolve(true);
      } else {
        console.log('❌ Server not running on port 3000');
        resolve(false);
      }
    });
  });
}

async function verifySetup() {
  console.log('1. Checking service account credentials...');
  const credentialsOk = checkServiceAccount();
  
  console.log('\n2. Checking environment configuration...');
  const envOk = checkEnvironment();
  
  console.log('\n3. Checking server status...');
  const serverOk = await checkServer();
  
  console.log('\n📊 Setup Status:');
  if (credentialsOk && envOk && serverOk) {
    console.log('🎉 All systems ready!');
    console.log('\n🧪 Ready to test:');
    console.log('   - Open: http://localhost:3000');
    console.log('   - Upload a PDF or image file');
    console.log('   - Test AI analysis features');
  } else {
    console.log('⚠️  Some components need attention');
    if (!credentialsOk) {
      console.log('   - Complete Google Cloud setup');
    }
    if (!envOk) {
      console.log('   - Check environment configuration');
    }
    if (!serverOk) {
      console.log('   - Start the server: node backend/server.js');
    }
  }
  
  console.log('\n🚀 Your application URL: http://localhost:3000');
}

verifySetup();
