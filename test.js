const fs = require('fs');
const path = require('path');

// Test function to check all components
async function testComponents() {
  console.log('🧪 Testing Healthcare Report Analyzer Components...\n');

  // Test 1: Check if all required files exist
  console.log('1. Checking file structure...');
  const requiredFiles = [
    'package.json',
    'backend/server.js',
    'backend/analyze.js',
    'backend/pdfParser.js',
    'backend/ocr.js',
    'backend/routes/analyzeRoute.js',
    'frontend/index.html',
    'frontend/script.js',
    'frontend/style.css',
    '.env'
  ];

  let allFilesExist = true;
  for (const file of requiredFiles) {
    if (fs.existsSync(file)) {
      console.log(`   ✅ ${file}`);
    } else {
      console.log(`   ❌ ${file} - MISSING`);
      allFilesExist = false;
    }
  }

  // Test 2: Check if dependencies are installed
  console.log('\n2. Checking dependencies...');
  if (fs.existsSync('node_modules')) {
    console.log('   ✅ node_modules directory exists');
    
    // Check key dependencies
    const keyDeps = ['express', 'multer', 'pdf-parse', 'tesseract.js', '@google-cloud/vertexai'];
    for (const dep of keyDeps) {
      if (fs.existsSync(`node_modules/${dep}`)) {
        console.log(`   ✅ ${dep}`);
      } else {
        console.log(`   ❌ ${dep} - NOT INSTALLED`);
      }
    }
  } else {
    console.log('   ❌ node_modules directory missing - run npm install');
  }

  // Test 3: Check environment variables
  console.log('\n3. Checking environment configuration...');
  if (fs.existsSync('.env')) {
    console.log('   ✅ .env file exists');
    const envContent = fs.readFileSync('.env', 'utf8');
    if (envContent.includes('GOOGLE_APPLICATION_CREDENTIALS')) {
      console.log('   ✅ Google Cloud credentials path configured');
    } else {
      console.log('   ⚠️  Google Cloud credentials not configured (will work in demo mode)');
    }
  } else {
    console.log('   ❌ .env file missing');
  }

  // Test 4: Check if server can start
  console.log('\n4. Testing server startup...');
  try {
    const server = require('./backend/server');
    console.log('   ✅ Server module loads successfully');
  } catch (error) {
    console.log(`   ❌ Server module error: ${error.message}`);
  }

  console.log('\n🎉 Testing completed!');
  console.log('\n📋 Next Steps:');
  console.log('1. Open http://localhost:3000 in your browser');
  console.log('2. Upload a PDF or image file to test the analyzer');
  console.log('3. Configure Google Cloud credentials for full AI analysis');
  console.log('4. Check the README.md for detailed setup instructions');
}

// Run the test
testComponents().catch(console.error);
