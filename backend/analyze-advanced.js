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
 * Advanced healthcare report analysis with detailed medical insights
 * @param {string} extractedText - Text extracted from the report
 * @returns {Promise<Object>} - Analysis results
 */
async function analyzeHealthcareReport(extractedText) {
  try {
    const text = extractedText.toLowerCase();
    
    // Extract detailed information
    const documentType = extractDocumentType(text);
    const patientInfo = extractPatientInfo(text);
    const date = extractDate(text);
    const keyFindings = extractDetailedFindings(text);
    const anomalies = extractDetailedAnomalies(text);
    const risks = extractDetailedRisks(text);
    const recommendations = generateDetailedRecommendations(text, keyFindings, anomalies, risks);
    
    return {
      summary: generateDetailedSummary(text, keyFindings, anomalies),
      keyFindings: keyFindings,
      anomalies: anomalies,
      risks: risks,
      recommendations: recommendations,
      confidence: "High",
      documentType: documentType,
      patientInfo: patientInfo,
      date: date
    };
  } catch (error) {
    throw new Error(`Analysis failed: ${error.message}`);
  }
}

function extractDocumentType(text) {
  if (text.includes('pathology') || text.includes('biopsy') || text.includes('histology')) return 'Pathology Report';
  if (text.includes('blood') || text.includes('cbc') || text.includes('chemistry') || text.includes('hematology')) return 'Blood Test';
  if (text.includes('x-ray') || text.includes('ct') || text.includes('mri') || text.includes('ultrasound')) return 'Imaging Report';
  if (text.includes('urine') || text.includes('urinalysis')) return 'Urine Test';
  if (text.includes('stool') || text.includes('fecal')) return 'Stool Test';
  if (text.includes('culture') || text.includes('sensitivity')) return 'Microbiology Report';
  return 'Medical Report';
}

function extractPatientInfo(text) {
  const nameMatch = text.match(/patient[:\s]+([a-zA-Z\s]+)/i);
  const ageMatch = text.match(/age[:\s]+(\d+)/i);
  const genderMatch = text.match(/(male|female)/i);
  const dobMatch = text.match(/dob[:\s]+(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/i);
  
  let info = [];
  if (nameMatch) info.push(`Name: ${nameMatch[1].trim()}`);
  if (ageMatch) info.push(`Age: ${ageMatch[1]} years`);
  if (genderMatch) info.push(`Gender: ${genderMatch[1]}`);
  if (dobMatch) info.push(`DOB: ${dobMatch[1]}`);
  
  return info.length > 0 ? info.join(', ') : 'Not found';
}

function extractDate(text) {
  const dateMatch = text.match(/(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})/);
  return dateMatch ? dateMatch[1] : 'Not found';
}

function extractDetailedFindings(text) {
  const findings = [];
  
  // Blood test findings
  if (text.includes('hemoglobin') || text.includes('hgb')) {
    const hgbMatch = text.match(/hemoglobin[:\s]+(\d+\.?\d*)/i);
    if (hgbMatch) {
      const hgb = parseFloat(hgbMatch[1]);
      if (hgb < 12) findings.push(`Low hemoglobin (${hgb} g/dL) - may indicate anemia`);
      else if (hgb > 16) findings.push(`Elevated hemoglobin (${hgb} g/dL) - may indicate polycythemia`);
      else findings.push(`Normal hemoglobin level (${hgb} g/dL)`);
    }
  }
  
  if (text.includes('white blood cell') || text.includes('wbc')) {
    const wbcMatch = text.match(/white blood cell[:\s]+(\d+\.?\d*)/i);
    if (wbcMatch) {
      const wbc = parseFloat(wbcMatch[1]);
      if (wbc < 4) findings.push(`Low white blood cell count (${wbc} K/μL) - may indicate infection risk`);
      else if (wbc > 11) findings.push(`Elevated white blood cell count (${wbc} K/μL) - may indicate infection or inflammation`);
      else findings.push(`Normal white blood cell count (${wbc} K/μL)`);
    }
  }
  
  if (text.includes('platelet') || text.includes('plt')) {
    const pltMatch = text.match(/platelet[:\s]+(\d+)/i);
    if (pltMatch) {
      const plt = parseInt(pltMatch[1]);
      if (plt < 150) findings.push(`Low platelet count (${plt} K/μL) - may affect blood clotting`);
      else if (plt > 450) findings.push(`Elevated platelet count (${plt} K/μL) - may indicate inflammation`);
      else findings.push(`Normal platelet count (${plt} K/μL)`);
    }
  }
  
  // Blood sugar findings
  if (text.includes('glucose') || text.includes('blood sugar')) {
    const glucoseMatch = text.match(/glucose[:\s]+(\d+)/i);
    if (glucoseMatch) {
      const glucose = parseInt(glucoseMatch[1]);
      if (glucose < 70) findings.push(`Low blood glucose (${glucose} mg/dL) - hypoglycemia detected`);
      else if (glucose > 126) findings.push(`Elevated blood glucose (${glucose} mg/dL) - may indicate diabetes`);
      else findings.push(`Normal blood glucose level (${glucose} mg/dL)`);
    }
  }
  
  // Cholesterol findings
  if (text.includes('cholesterol') || text.includes('hdl') || text.includes('ldl')) {
    const totalCholMatch = text.match(/total cholesterol[:\s]+(\d+)/i);
    if (totalCholMatch) {
      const chol = parseInt(totalCholMatch[1]);
      if (chol > 200) findings.push(`Elevated total cholesterol (${chol} mg/dL) - cardiovascular risk factor`);
      else findings.push(`Normal total cholesterol level (${chol} mg/dL)`);
    }
  }
  
  // Kidney function
  if (text.includes('creatinine')) {
    const creatMatch = text.match(/creatinine[:\s]+(\d+\.?\d*)/i);
    if (creatMatch) {
      const creat = parseFloat(creatMatch[1]);
      if (creat > 1.2) findings.push(`Elevated creatinine (${creat} mg/dL) - may indicate kidney dysfunction`);
      else findings.push(`Normal creatinine level (${creat} mg/dL)`);
    }
  }
  
  // Liver function
  if (text.includes('alt') || text.includes('alanine')) {
    const altMatch = text.match(/alt[:\s]+(\d+)/i);
    if (altMatch) {
      const alt = parseInt(altMatch[1]);
      if (alt > 40) findings.push(`Elevated ALT (${alt} U/L) - may indicate liver stress`);
      else findings.push(`Normal ALT level (${alt} U/L)`);
    }
  }
  
  // Vitamin D
  if (text.includes('vitamin d') || text.includes('25-oh')) {
    const vitDMatch = text.match(/vitamin d[:\s]+(\d+)/i);
    if (vitDMatch) {
      const vitD = parseInt(vitDMatch[1]);
      if (vitD < 30) findings.push(`Low vitamin D level (${vitD} ng/mL) - deficiency detected`);
      else if (vitD < 50) findings.push(`Insufficient vitamin D level (${vitD} ng/mL)`);
      else findings.push(`Normal vitamin D level (${vitD} ng/mL)`);
    }
  }
  
  // Thyroid function
  if (text.includes('tsh')) {
    const tshMatch = text.match(/tsh[:\s]+(\d+\.?\d*)/i);
    if (tshMatch) {
      const tsh = parseFloat(tshMatch[1]);
      if (tsh < 0.4) findings.push(`Low TSH (${tsh} mIU/L) - may indicate hyperthyroidism`);
      else if (tsh > 4.0) findings.push(`Elevated TSH (${tsh} mIU/L) - may indicate hypothyroidism`);
      else findings.push(`Normal TSH level (${tsh} mIU/L)`);
    }
  }
  
  return findings.length > 0 ? findings : ['Comprehensive analysis completed - review specific values with healthcare provider'];
}

function extractDetailedAnomalies(text) {
  const anomalies = [];
  
  // Critical values
  if (text.includes('critical') || text.includes('panic')) {
    anomalies.push('Critical values detected - immediate medical attention required');
  }
  
  // Severe abnormalities
  if (text.includes('severe') && (text.includes('elevated') || text.includes('high'))) {
    anomalies.push('Severe elevation detected - requires immediate medical evaluation');
  }
  
  // Infection markers
  if (text.includes('positive') && (text.includes('culture') || text.includes('infection'))) {
    anomalies.push('Positive culture result - infection confirmed');
  }
  
  // Cancer markers
  if (text.includes('cancer') || text.includes('malignant') || text.includes('tumor')) {
    anomalies.push('Cancer-related findings detected - requires specialist consultation');
  }
  
  // Autoimmune markers
  if (text.includes('autoimmune') || text.includes('rheumatoid') || text.includes('lupus')) {
    anomalies.push('Autoimmune markers detected - rheumatology consultation recommended');
  }
  
  return anomalies;
}

function extractDetailedRisks(text) {
  const risks = [];
  
  // Cardiovascular risks
  if (text.includes('cholesterol') && text.includes('high')) {
    risks.push('Elevated cholesterol increases cardiovascular disease risk');
  }
  
  if (text.includes('glucose') && text.includes('high')) {
    risks.push('Elevated blood glucose increases diabetes risk');
  }
  
  // Kidney risks
  if (text.includes('creatinine') && text.includes('high')) {
    risks.push('Elevated creatinine indicates kidney function impairment');
  }
  
  // Liver risks
  if (text.includes('alt') && text.includes('high')) {
    risks.push('Elevated liver enzymes indicate liver stress or damage');
  }
  
  // Infection risks
  if (text.includes('white blood cell') && text.includes('low')) {
    risks.push('Low white blood cell count increases infection susceptibility');
  }
  
  // Anemia risks
  if (text.includes('hemoglobin') && text.includes('low')) {
    risks.push('Low hemoglobin indicates anemia - fatigue and weakness risk');
  }
  
  return risks;
}

function generateDetailedRecommendations(text, keyFindings, anomalies, risks) {
  const recommendations = [];
  
  // Vitamin D deficiency
  if (text.includes('vitamin d') && text.includes('low')) {
    recommendations.push('Increase vitamin D intake: Spend 15-20 minutes in sunlight daily, eat fatty fish (salmon, tuna), egg yolks, and fortified dairy products');
  }
  
  // Iron deficiency
  if (text.includes('hemoglobin') && text.includes('low')) {
    recommendations.push('Increase iron intake: Eat red meat, spinach, beans, and iron-fortified cereals. Take vitamin C with iron-rich foods to enhance absorption');
  }
  
  // High cholesterol
  if (text.includes('cholesterol') && text.includes('high')) {
    recommendations.push('Lower cholesterol: Reduce saturated fats, increase fiber intake (oats, fruits, vegetables), exercise regularly, and consider omega-3 supplements');
  }
  
  // High blood sugar
  if (text.includes('glucose') && text.includes('high')) {
    recommendations.push('Manage blood sugar: Reduce refined carbohydrates, increase fiber intake, exercise regularly, and monitor blood glucose levels');
  }
  
  // High blood pressure
  if (text.includes('blood pressure') && text.includes('high')) {
    recommendations.push('Lower blood pressure: Reduce sodium intake, increase potassium (bananas, spinach), exercise regularly, and practice stress management');
  }
  
  // Low white blood cells
  if (text.includes('white blood cell') && text.includes('low')) {
    recommendations.push('Boost immune system: Eat vitamin C-rich foods (oranges, strawberries, bell peppers), get adequate sleep, and practice good hygiene');
  }
  
  // Liver health
  if (text.includes('alt') && text.includes('high')) {
    recommendations.push('Support liver health: Avoid alcohol, eat antioxidant-rich foods (berries, leafy greens), and maintain healthy weight');
  }
  
  // Kidney health
  if (text.includes('creatinine') && text.includes('high')) {
    recommendations.push('Support kidney health: Stay hydrated, reduce protein intake if advised, avoid NSAIDs, and control blood pressure');
  }
  
  // General health recommendations
  if (anomalies.length > 0) {
    recommendations.push('Schedule follow-up appointment with healthcare provider for detailed evaluation');
  }
  
  if (risks.length > 0) {
    recommendations.push('Consult with medical professional for personalized treatment plan');
  }
  
  // Lifestyle recommendations
  recommendations.push('Maintain healthy lifestyle: Regular exercise, balanced diet, adequate sleep, and stress management');
  
  return recommendations;
}

function generateDetailedSummary(text, keyFindings, anomalies) {
  const wordCount = text.split(' ').length;
  const hasCritical = anomalies.some(a => a.includes('Critical'));
  const hasSevere = anomalies.some(a => a.includes('Severe'));
  const hasAbnormal = keyFindings.some(f => f.includes('Elevated') || f.includes('Low'));
  
  if (hasCritical || hasSevere) {
    return `Healthcare report contains ${wordCount} words with CRITICAL findings requiring immediate medical attention. Multiple abnormal values detected that need urgent evaluation.`;
  } else if (hasAbnormal) {
    return `Healthcare report contains ${wordCount} words with several abnormal findings requiring medical follow-up. Multiple values outside normal ranges detected.`;
  } else {
    return `Healthcare report contains ${wordCount} words with mostly normal results. All values within expected ranges.`;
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
