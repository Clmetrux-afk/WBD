const express = require('express');
const multer = require('multer');
const path = require('path');
const { processHealthcareReport } = require('../analyze-advanced');
const { generateChatbotResponse, generateFollowUpQuestions } = require('../chatbot');

const router = express.Router();

// Configure multer for file uploads with increased limits
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB file size limit
  },
  fileFilter: (req, file, cb) => {
    // Check file type
    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/tiff',
      'image/bmp'
    ];
    
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error(`Unsupported file type: ${file.mimetype}. Supported types: PDF, JPEG, PNG, TIFF, BMP`), false);
    }
  }
});

/**
 * POST /api/analyze
 * Upload and analyze healthcare report
 */
router.post('/analyze', upload.single('file'), async (req, res) => {
  try {
    // Check if file was uploaded
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No file uploaded. Please select a PDF or image file.'
      });
    }

    console.log(`Received file: ${req.file.originalname}, Type: ${req.file.mimetype}, Size: ${req.file.size} bytes`);

    // Check file size
    if (req.file.size > 10 * 1024 * 1024) {
      return res.status(400).json({
        success: false,
        error: 'File too large. Maximum size is 10MB.'
      });
    }

    // Process the file with timeout handling
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('Analysis timeout - file too large or processing too slow')), 25000);
    });

    const analysisPromise = processHealthcareReport(req.file.buffer, req.file.mimetype);
    
    const result = await Promise.race([analysisPromise, timeoutPromise]);

    if (result.success) {
      res.json({
        success: true,
        message: 'Analysis completed successfully',
        data: result
      });
    } else {
      res.status(400).json({
        success: false,
        error: result.error,
        fileInfo: result.fileInfo
      });
    }

  } catch (error) {
    console.error('Route error:', error);
    
    // Handle timeout errors specifically
    if (error.message.includes('timeout')) {
      return res.status(408).json({
        success: false,
        error: 'Analysis timeout - try with a smaller file or contact support',
        suggestion: 'Large files may take longer to process'
      });
    }

    res.status(500).json({
      success: false,
      error: 'Internal server error during analysis',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Analysis failed'
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 */
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Analysis service is healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

/**
 * GET /api/supported-formats
 * Get supported file formats
 */
router.get('/supported-formats', (req, res) => {
  res.json({
    success: true,
    formats: [
      {
        type: 'PDF Documents',
        extensions: ['.pdf'],
        mimeTypes: ['application/pdf']
      },
      {
        type: 'Image Files',
        extensions: ['.jpg', '.jpeg', '.png', '.tiff', '.bmp'],
        mimeTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/tiff', 'image/bmp']
      }
    ],
    maxFileSize: '4MB (Vercel compatible)',
    deployment: 'Vercel optimized'
  });
});

/**
 * POST /api/chatbot/ask
 * Ask questions about an analyzed report
 */
router.post('/chatbot/ask', async (req, res) => {
  try {
    const { question, reportAnalysis, extractedText, conversationHistory } = req.body;

    // Validate required fields
    if (!question || !reportAnalysis) {
      return res.status(400).json({
        success: false,
        error: 'Question and report analysis are required.'
      });
    }

    console.log(`Chatbot question received: ${question.substring(0, 100)}...`);

    // Generate chatbot response with conversation history
    const response = await generateChatbotResponse(question, reportAnalysis, extractedText || '', conversationHistory || []);

    if (response.success) {
      res.json({
        success: true,
        message: 'Chatbot response generated successfully',
        data: response
      });
    } else {
      res.status(400).json({
        success: false,
        error: response.error,
        response: response.response
      });
    }

  } catch (error) {
    console.error('Chatbot route error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error during chatbot processing',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Chatbot processing failed'
    });
  }
});

/**
 * POST /api/chatbot/suggestions
 * Get follow-up question suggestions based on report analysis
 */
router.post('/chatbot/suggestions', async (req, res) => {
  try {
    const { reportAnalysis } = req.body;

    // Validate required fields
    if (!reportAnalysis) {
      return res.status(400).json({
        success: false,
        error: 'Report analysis is required.'
      });
    }

    console.log('Generating follow-up suggestions...');

    // Generate follow-up questions
    const suggestions = await generateFollowUpQuestions(reportAnalysis);

    res.json({
      success: true,
      message: 'Follow-up suggestions generated successfully',
      data: {
        suggestions,
        timestamp: new Date().toISOString(),
        reportId: reportAnalysis.reportId || 'N/A'
      }
    });

  } catch (error) {
    console.error('Suggestions route error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error during suggestions generation',
      message: process.env.NODE_ENV === 'development' ? error.message : 'Suggestions generation failed'
    });
  }
});

// Error handling middleware for multer errors
router.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        error: 'File too large. Maximum size is 4MB for Vercel deployment.'
      });
    }
  }
  
  if (error.message.includes('Unsupported file type')) {
    return res.status(400).json({
      success: false,
      error: error.message
    });
  }

  next(error);
});

module.exports = router;
