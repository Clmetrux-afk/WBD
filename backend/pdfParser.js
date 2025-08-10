const pdfParse = require('pdf-parse');

/**
 * Extract text from PDF buffer
 * @param {Buffer} pdfBuffer - The PDF file buffer
 * @returns {Promise<string>} - Extracted text from PDF
 */
async function extractTextFromPDF(pdfBuffer) {
  try {
    const data = await pdfParse(pdfBuffer);
    return data.text;
  } catch (error) {
    throw new Error(`Failed to parse PDF: ${error.message}`);
  }
}

/**
 * Get PDF metadata
 * @param {Buffer} pdfBuffer - The PDF file buffer
 * @returns {Promise<Object>} - PDF metadata
 */
async function getPDFMetadata(pdfBuffer) {
  try {
    const data = await pdfParse(pdfBuffer);
    return {
      pages: data.numpages,
      info: data.info,
      metadata: data.metadata,
      version: data.version
    };
  } catch (error) {
    throw new Error(`Failed to get PDF metadata: ${error.message}`);
  }
}

module.exports = {
  extractTextFromPDF,
  getPDFMetadata
};
