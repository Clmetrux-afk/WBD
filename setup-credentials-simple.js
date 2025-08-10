const fs = require('fs');

console.log('🔑 Setting up Google Cloud Credentials\n');

console.log('📋 Your Project Details:');
console.log('   Project Name: Web based development');
console.log('   Project Number: 229145027855');
console.log('   Project ID: web-based-development-464313\n');

console.log('🔧 Quick Setup Steps:\n');

console.log('1. Go to Google Cloud Console:');
console.log('   https://console.cloud.google.com/iam-admin/serviceaccounts?project=web-based-development-464313\n');

console.log('2. Create Service Account:');
console.log('   - Click "Create Service Account"');
console.log('   - Name: healthcare-analyzer');
console.log('   - Description: Healthcare report analyzer service account');
console.log('   - Click "Create and Continue"\n');

console.log('3. Add Permissions:');
console.log('   - Click "Select a role"');
console.log('   - Search for "Vertex AI"');
console.log('   - Select "Vertex AI User"');
console.log('   - Click "Continue" → "Done"\n');

console.log('4. Create Key:');
console.log('   - Click on your service account');
console.log('   - Go to "Keys" tab');
console.log('   - Click "Add Key" → "Create new key"');
console.log('   - Choose "JSON" format');
console.log('   - Click "Create"');
console.log('   - Download the JSON file\n');

console.log('5. Replace Credentials:');
console.log('   - Open your downloaded JSON file');
console.log('   - Copy ALL the content');
console.log('   - Replace everything in: backend/service-account.json');
console.log('   - Save the file\n');

console.log('6. Test Setup:');
console.log('   - Run: node verify-setup.js');
console.log('   - If successful, restart server: node backend/server.js\n');

console.log('🎯 Your application will be ready at: http://localhost:3000');

console.log('\n📞 Need help? The verification script will tell you exactly what to fix!');
