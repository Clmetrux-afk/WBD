#!/usr/bin/env node

const { spawn } = require('child_process');
const fs = require('fs');

console.log('🏥 Healthcare Report Analyzer - Quick Start\n');

const commands = {
  'start': 'Start the server',
  'dev': 'Start server with nodemon (auto-restart)',
  'test': 'Run component tests',
  'setup': 'Show setup instructions',
  'help': 'Show this help'
};

const command = process.argv[2];

if (!command || command === 'help') {
  console.log('Available commands:');
  Object.entries(commands).forEach(([cmd, desc]) => {
    console.log(`  ${cmd.padEnd(10)} - ${desc}`);
  });
  console.log('\nExample: node start.js dev');
  process.exit(0);
}

switch (command) {
  case 'start':
    console.log('🚀 Starting server...');
    spawn('node', ['backend/server.js'], { stdio: 'inherit' });
    break;
    
  case 'dev':
    console.log('🔄 Starting server in development mode...');
    // Check if nodemon is installed
    if (fs.existsSync('node_modules/nodemon')) {
      spawn('npx', ['nodemon', 'backend/server.js'], { stdio: 'inherit' });
    } else {
      console.log('Installing nodemon for development...');
      spawn('npm', ['install', '--save-dev', 'nodemon'], { stdio: 'inherit' })
        .on('close', () => {
          spawn('npx', ['nodemon', 'backend/server.js'], { stdio: 'inherit' });
        });
    }
    break;
    
  case 'test':
    console.log('🧪 Running tests...');
    spawn('node', ['test.js'], { stdio: 'inherit' });
    break;
    
  case 'setup':
    console.log('📋 Setup instructions...');
    spawn('node', ['setup.js'], { stdio: 'inherit' });
    break;
    
  default:
    console.log(`❌ Unknown command: ${command}`);
    console.log('Run "node start.js help" for available commands');
    process.exit(1);
}
