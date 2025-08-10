const fs = require('fs');
const path = require('path');

console.log('🚀 Automated Google Cloud Setup for Healthcare Report Analyzer\n');

console.log('📋 Your Project Details:');
console.log('   Project ID: web-based-development-464313');
console.log('   Project Number: 229145027855');
console.log('   Location: us-central1\n');

console.log('🔧 Step 1: Enable Vertex AI API');
console.log('   Opening Google Cloud Console...');
console.log('   - Go to: https://console.cloud.google.com/apis/library/aiplatform.googleapis.com?project=web-based-development-464313');
console.log('   - Click "Enable" if not already enabled');
console.log('   - Wait for API to be enabled\n');

console.log('🔧 Step 2: Create Service Account');
console.log('   Opening Service Account creation...');
console.log('   - Go to: https://console.cloud.google.com/iam-admin/serviceaccounts?project=web-based-development-464313');
console.log('   - Click "Create Service Account"');
console.log('   - Service Account Name: healthcare-analyzer');
console.log('   - Description: Service account for healthcare report analyzer');
console.log('   - Click "Create and Continue"\n');

console.log('🔧 Step 3: Add Permissions');
console.log('   - Click "Select a role"');
console.log('   - Search for "Vertex AI"');
console.log('   - Select "Vertex AI User"');
console.log('   - Click "Continue"');
console.log('   - Click "Done"\n');

console.log('🔧 Step 4: Create and Download Key');
console.log('   - Click on your "healthcare-analyzer" service account');
console.log('   - Go to "Keys" tab');
console.log('   - Click "Add Key" → "Create new key"');
console.log('   - Choose "JSON" format');
console.log('   - Click "Create"');
console.log('   - The JSON file will download automatically\n');

console.log('🔧 Step 5: Replace Credentials File');
console.log('   - Find your downloaded JSON file (usually in Downloads folder)');
console.log('   - Copy the entire contents of the JSON file');
console.log('   - Replace the contents of: backend/service-account.json');
console.log('   - Save the file\n');

console.log('🔧 Step 6: Restart Server');
console.log('   - Stop the current server (Ctrl+C in terminal)');
console.log('   - Run: node backend/server.js\n');

console.log('🧪 Step 7: Test the Application');
console.log('   - Open: http://localhost:3000');
console.log('   - Upload a PDF or image file');
console.log('   - Check if AI analysis works without errors\n');

console.log('📞 Troubleshooting:');
console.log('   - If you get authentication errors, check the JSON file format');
console.log('   - Make sure the project_id in the JSON matches: web-based-development-464313');
console.log('   - Verify Vertex AI API is enabled in your project\n');

console.log('🎯 Ready to proceed? Follow the steps above and then test your application!');
console.log('   Your application will be available at: http://localhost:3000');
