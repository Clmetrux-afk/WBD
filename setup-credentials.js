const fs = require('fs');
const path = require('path');

console.log('🔑 Google Cloud Credentials Setup\n');

console.log('📋 Step-by-Step Instructions:\n');

console.log('1. Enable Vertex AI API:');
console.log('   ✅ Link opened in browser');
console.log('   - Click "Enable" if not already enabled\n');

console.log('2. Create Service Account:');
console.log('   ✅ Link opened in browser');
console.log('   - Click "Create Service Account"');
console.log('   - Name: healthcare-analyzer');
console.log('   - Description: Service account for healthcare report analyzer');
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
console.log('   - Copy your downloaded JSON file');
console.log('   - Replace: backend/service-account.json');
console.log('   - Restart the server\n');

console.log('🧪 Test after setup:');
console.log('   - Upload a file at http://localhost:3000');
console.log('   - Check if AI analysis works');

console.log('\n📞 Need help? Check the error logs in the browser console.');
