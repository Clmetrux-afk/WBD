const pdfParser = require('./pdfParser');
const ocr = require('./ocr');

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
 * Analyze healthcare report using basic text analysis
 * @param {string} extractedText - Text extracted from the report
 * @returns {Promise<Object>} - Analysis results
 */
async function analyzeHealthcareReport(extractedText) {
  try {
    // Basic text analysis without AI
    const text = extractedText.toLowerCase();
    
    // Extract basic information
    const documentType = extractDocumentType(text);
    const patientInfo = extractPatientInfo(text);
    const date = extractDate(text);
    const keyFindings = extractKeyFindings(text);
    const anomalies = extractAnomalies(text);
    const risks = extractRisks(text);
    
    return {
      summary: generateSummary(text),
      keyFindings: keyFindings,
      anomalies: anomalies,
      risks: risks,
      recommendations: generateRecommendations(keyFindings, anomalies, risks),
      confidence: "Medium",
      documentType: documentType,
      patientInfo: patientInfo,
      date: date
    };
  } catch (error) {
    throw new Error(`Analysis failed: ${error.message}`);
  }
}

function extractDocumentType(text) {
  if (text.includes('pathology') || text.includes('biopsy')) return 'Pathology Report';
  if (text.includes('blood') || text.includes('cbc') || text.includes('chemistry')) return 'Blood Test';
  if (text.includes('x-ray') || text.includes('ct') || text.includes('mri')) return 'Imaging Report';
  if (text.includes('urine') || text.includes('urinalysis')) return 'Urine Test';
  return 'Medical Report';
}

function extractPatientInfo(text) {
  // Basic patient info extraction
  const nameMatch = text.match(/patient[:\s]+([a-zA-Z\s]+)/i);
  const ageMatch = text.match(/age[:\s]+(\d+)/i);
  const genderMatch = text.match(/(male|female)/i);
  
  let info = [];
  if (nameMatch) info.push(`Name: ${nameMatch[1].trim()}`);
  if (ageMatch) info.push(`Age: ${ageMatch[1]}`);
  if (genderMatch) info.push(`Gender: ${genderMatch[1]}`);
  
  return info.length > 0 ? info.join(', ') : 'Not found';
}

function extractDate(text) {
  const dateMatch = text.match(/(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/);
  return dateMatch ? dateMatch[1] : 'Not found';
}

function extractKeyFindings(text) {
  const findings = [];
  
  // Look for common medical terms
  if (text.includes('normal') || text.includes('within normal limits')) {
    findings.push('Results within normal limits');
  }
  if (text.includes('elevated') || text.includes('high')) {
    findings.push('Elevated levels detected');
  }
  if (text.includes('low') || text.includes('decreased')) {
    findings.push('Decreased levels detected');
  }
  if (text.includes('positive')) {
    findings.push('Positive result detected');
  }
  if (text.includes('negative')) {
    findings.push('Negative result detected');
  }
  
  return findings.length > 0 ? findings : ['Text extraction completed successfully'];
}

function extractAnomalies(text) {
  const anomalies = [];
  
  if (text.includes('abnormal') || text.includes('irregular')) {
    anomalies.push('Abnormal findings detected');
  }
  if (text.includes('elevated') && (text.includes('critical') || text.includes('high'))) {
    anomalies.push('Critically elevated levels');
  }
  if (text.includes('positive') && (text.includes('infection') || text.includes('disease'))) {
    anomalies.push('Positive for infection or disease');
  }
  
  return anomalies;
}

function extractRisks(text) {
  const risks = [];
  
  if (text.includes('elevated') || text.includes('high')) {
    risks.push('Elevated levels may indicate health concerns');
  }
  if (text.includes('abnormal')) {
    risks.push('Abnormal results require follow-up');
  }
  if (text.includes('positive')) {
    risks.push('Positive results may require treatment');
  }
  
  return risks;
}

function generateSummary(text) {
  const wordCount = text.split(' ').length;
  const hasAbnormal = text.includes('abnormal') || text.includes('elevated') || text.includes('high');
  const hasNormal = text.includes('normal') || text.includes('within normal limits');
  
  if (hasAbnormal) {
    return `Healthcare report contains ${wordCount} words with abnormal findings that require attention.`;
  } else if (hasNormal) {
    return `Healthcare report contains ${wordCount} words with mostly normal results.`;
  } else {
    return `Healthcare report contains ${wordCount} words. Analysis completed successfully.`;
  }
}

function generateRecommendations(keyFindings, anomalies, risks) {
  const recommendations = [];
  
  if (anomalies.length > 0) {
    recommendations.push('Schedule follow-up appointment with healthcare provider');
  }
  if (risks.length > 0) {
    recommendations.push('Consult with medical professional for detailed interpretation');
  }
  if (keyFindings.length > 0) {
    recommendations.push('Review results with your doctor');
  }
  
  return recommendations.length > 0 ? recommendations : ['Consult healthcare provider for medical advice'];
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
    
    return {
      success: true,
      extractedText: extractedText.substring(0, 500) + (extractedText.length > 500 ? '...' : ''),
      analysis: analysis,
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
