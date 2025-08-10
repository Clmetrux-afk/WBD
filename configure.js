const fs = require('fs');

console.log('🔧 Configuring Healthcare Report Analyzer for your Google Cloud project...\n');

// Your project details
const projectConfig = {
  PROJECT_ID: 'web-based-development-464313',
  PROJECT_NUMBER: '229145027855',
  LOCATION: 'us-central1',
  PORT: 3000,
  NODE_ENV: 'development',
  CORS_ORIGIN: 'http://localhost:3000'
};

// Create .env content
const envContent = `# Google Cloud Configuration
GOOGLE_APPLICATION_CREDENTIALS=./backend/service-account.json
PROJECT_ID=${projectConfig.PROJECT_ID}
LOCATION=${projectConfig.LOCATION}

# Server Configuration
PORT=${projectConfig.PORT}
NODE_ENV=${projectConfig.NODE_ENV}

# CORS Configuration
CORS_ORIGIN=${projectConfig.CORS_ORIGIN}
`;

console.log('📋 Your Project Configuration:');
console.log(`   Project ID: ${projectConfig.PROJECT_ID}`);
console.log(`   Project Number: ${projectConfig.PROJECT_NUMBER}`);
console.log(`   Location: ${projectConfig.LOCATION}`);
console.log(`   Server Port: ${projectConfig.PORT}`);

console.log('\n📄 Creating .env file...');
try {
  fs.writeFileSync('.env', envContent);
  console.log('   ✅ .env file created successfully');
} catch (error) {
  console.log('   ❌ Could not create .env file automatically');
  console.log('   📝 Please create .env file manually with this content:');
  console.log('\n' + envContent);
}

console.log('\n🔑 Next Steps for Google Cloud Setup:');
console.log('1. Go to https://console.cloud.google.com/');
console.log('2. Select your project: web-based-development-464313');
console.log('3. Enable Vertex AI API');
console.log('4. Create a service account with Vertex AI permissions');
console.log('5. Download the service account key JSON file');
console.log('6. Replace backend/service-account.json with your actual key');

console.log('\n🧪 Test your setup:');
console.log('   node test.js');

console.log('\n🚀 Start the server:');
console.log('   node backend/server.js');

console.log('\n🌐 Access your application:');
console.log('   http://localhost:3000');
