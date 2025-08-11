const express = require('express');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Enhanced CORS configuration for production
const allowedLocalOrigins = ['http://localhost:3000', 'http://localhost:3001'];
const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    const corsOriginEnv = process.env.CORS_ORIGIN || '';
    const allowed = [corsOriginEnv, ...allowedLocalOrigins].filter(Boolean);

    const isAllowedDirect = allowed.includes(origin);
    const isRender = /\.onrender\.com$/i.test(new URL(origin).hostname);
    const isFly = /\.fly\.dev$/i.test(new URL(origin).hostname);
    const isVercel = /\.vercel\.app$/i.test(new URL(origin).hostname);

    if (isAllowedDirect || isRender || isFly || isVercel) {
      return callback(null, true);
    }
    return callback(new Error('Not allowed by CORS'));
  },
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

// Optional API key middleware (enabled when REQUIRE_API_KEY=true and API_KEY is set)
function requireApiKey(req, res, next) {
  try {
    const mustRequire = String(process.env.REQUIRE_API_KEY || '').toLowerCase() === 'true';
    const serverApiKey = process.env.API_KEY || '';
    const serverApiKeyHash = (process.env.API_KEY_SHA256 || '').toLowerCase();
    const usingHash = Boolean(serverApiKeyHash);

    if (!mustRequire || (!serverApiKey && !serverApiKeyHash)) {
      return next();
    }

    const headerKey = req.header('x-api-key');
    const authHeader = req.header('authorization') || '';
    const bearerKey = authHeader.toLowerCase().startsWith('bearer ')
      ? authHeader.slice(7).trim()
      : '';

    const provided = headerKey || bearerKey;

    if (usingHash) {
      if (!provided) {
        return res.status(401).json({
          success: false,
          error: 'Unauthorized: missing or invalid API key',
          hint: 'Provide x-api-key header or Authorization: Bearer <API_KEY>'
        });
      }
      const hash = crypto.createHash('sha256').update(provided, 'utf8').digest('hex').toLowerCase();
      if (hash === serverApiKeyHash) {
        return next();
      }
    } else if (provided && serverApiKey && provided === serverApiKey) {
      return next();
    }

    return res.status(401).json({
      success: false,
      error: 'Unauthorized: missing or invalid API key',
      hint: 'Provide x-api-key header or Authorization: Bearer <API_KEY>'
    });
  } catch (e) {
    return res.status(401).json({ success: false, error: 'Unauthorized' });
  }
}

// Prepare Google credentials if provided as raw JSON in env (for Render/Railway)
try {
  const rawCreds = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  if (rawCreds && rawCreds.trim().startsWith('{')) {
    const credsPath = path.join(os.tmpdir(), 'service-account.json');
    fs.writeFileSync(credsPath, rawCreds, { encoding: 'utf8' });
    process.env.GOOGLE_APPLICATION_CREDENTIALS = credsPath;
    console.log('🔐 Service account JSON written to', credsPath);
  }
} catch (err) {
  console.error('Failed to prepare Google credentials from env:', err.message);
}

// Body parser middleware with increased size limits
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Serve static files from frontend directory
app.use(express.static(path.join(__dirname, '../frontend')));

// Import routes
const analyzeRoute = require('./routes/analyzeRoute');
const adminKeysRoute = require('./routes/adminKeysRoute');

// API routes (with optional API key enforcement)
app.use('/api', requireApiKey, analyzeRoute);
// Admin routes for API key management (protected by ADMIN_SECRET header)
app.use('/admin', adminKeysRoute);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Healthcare Report Analyzer is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Root endpoint - serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Catch-all route for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// Start server only when run directly, not when imported (e.g., tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Healthcare Report Analyzer server running on port ${PORT}`);
    console.log(`📱 Frontend available at: http://localhost:${PORT}`);
    console.log(`🔍 Health check: http://localhost:${PORT}/health`);
  });
}

module.exports = app;

