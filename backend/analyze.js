const { GoogleGenerativeAI } = require('@google/generative-ai');
const pdfParser = require('./pdfParser');
const ocr = require('./ocr');
const { generateDoctorVerification } = require('./doctorVerification');

// Initialize Google AI
let genAI, model;

try {
  const apiKey = process.env.GOOGLE_API_KEY
    || process.env.GENAI_API_KEY
    || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (apiKey) {
    genAI = new GoogleGenerativeAI(apiKey);
    const modelName = process.env.GOOGLE_GENAI_MODEL || 'gemini-1.5-pro';
    model = genAI.getGenerativeModel({ model: modelName });
    console.log('Google AI initialized successfully');
  } else {
    console.warn('Google AI not configured: missing GOOGLE_API_KEY. Falling back to basic analysis.');
    genAI = null;
    model = null;
  }
} catch (error) {
  console.warn('Google AI not properly configured.');
  genAI = null;
  model = null;
}

/**
 * Extract text from uploaded file (PDF or image)
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} mimeType - MIME type of the file
 * @returns {Promise<string>} - Extracted text
 */
async function extractTextFromFile(fileBuffer, mimeType) {
  try {
    if (mimeType === 'application/pdf') {
      return await pdfParser.extractTextFromPDF(fileBuffer);
    } else if (mimeType.startsWith('image/')) {
      return await ocr.extractTextFromImage(fileBuffer, mimeType);
    } else {
      throw new Error(`Unsupported file type: ${mimeType}`);
    }
  } catch (error) {
    throw new Error(`Text extraction failed: ${error.message}`);
  }
}

/**
 * Analyze healthcare report using Vertex AI
 * @param {string} extractedText - Text extracted from the report
 * @returns {Promise<Object>} - Analysis results
 */
async function analyzeHealthcareReport(extractedText) {
  try {
    // Check if Vertex AI is available
    if (!model) {
      return {
        summary: "Vertex AI not configured. Please set up Google Cloud credentials for AI analysis.",
        keyFindings: ["Text extraction completed successfully"],
        anomalies: [],
        risks: [],
        recommendations: ["Configure Google Cloud credentials for AI analysis"],
        confidence: "Low",
        documentType: "Unknown",
        patientInfo: "Not found",
        date: "Not found",
        extractedText: extractedText.substring(0, 500) + "..." // Show first 500 chars
      };
    }

    const prompt = `
You are a healthcare AI assistant analyzing medical reports. Please analyze the following healthcare report and provide a comprehensive analysis in JSON format.

Report Text:
${extractedText}

Please provide your analysis in the following JSON structure:
{
  "summary": "Brief summary of the report",
  "keyFindings": ["List of important findings"],
  "anomalies": ["Any unusual or concerning findings"],
  "risks": ["Potential risks identified"],
  "recommendations": ["Suggested actions or follow-ups"],
  "confidence": "High/Medium/Low based on clarity of the report",
  "documentType": "Type of healthcare document (lab report, imaging, etc.)",
  "patientInfo": "Any patient information found",
  "date": "Date of the report if found"
}

Focus on medical accuracy and provide actionable insights. If the text is unclear or incomplete, note this in the confidence level.
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON from the response
    try {
      // Extract JSON from the response (in case there's extra text)
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      } else {
        // If no JSON found, return a structured response
        return {
          summary: text,
          keyFindings: [],
          anomalies: [],
          risks: [],
          recommendations: [],
          confidence: "Medium",
          documentType: "Unknown",
          patientInfo: "Not found",
          date: "Not found"
        };
      }
    } catch (parseError) {
      console.error('Failed to parse AI response as JSON:', parseError);
      return {
        summary: text,
        keyFindings: [],
        anomalies: [],
        risks: [],
        recommendations: [],
        confidence: "Low",
        documentType: "Unknown",
        patientInfo: "Not found",
        date: "Not found",
        error: "Failed to parse AI response"
      };
    }
  } catch (error) {
    throw new Error(`AI analysis failed: ${error.message}`);
  }
}

/**
 * Process uploaded file and return analysis
 * @param {Buffer} fileBuffer - File buffer
 * @param {string} mimeType - MIME type
 * @returns {Promise<Object>} - Complete analysis results
 */
async function processHealthcareReport(fileBuffer, mimeType) {
  try {
    console.log(`Processing file with MIME type: ${mimeType}`);
    
    // Extract text from file
    const extractedText = await extractTextFromFile(fileBuffer, mimeType);
    console.log(`Extracted text length: ${extractedText.length} characters`);

    if (!extractedText || extractedText.trim().length === 0) {
      throw new Error('No text could be extracted from the file');
    }

    // Analyze the extracted text
    const analysis = await analyzeHealthcareReport(extractedText);
    
    // Generate unique report ID
    const reportId = `REP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    // Generate doctor verification
    const doctorVerification = generateDoctorVerification(extractedText, reportId);
    
    return {
      success: true,
      extractedText: extractedText.substring(0, 500) + (extractedText.length > 500 ? '...' : ''), // Truncate for response
      analysis: analysis,
      doctorVerification: doctorVerification,
      reportId: reportId,
      fileInfo: {
        mimeType: mimeType,
        size: fileBuffer.length,
        textLength: extractedText.length
      }
    };
  } catch (error) {
    console.error('Processing error:', error);
    return {
      success: false,
      error: error.message,
      extractedText: '',
      analysis: null,
      doctorVerification: null,
      reportId: null,
      fileInfo: {
        mimeType: mimeType,
        size: fileBuffer.length
      }
    };
  }
}

module.exports = {
  processHealthcareReport,
  extractTextFromFile,
  analyzeHealthcareReport
};
