const Tesseract = require('tesseract.js');

/**
 * Extract text from image using OCR
 * @param {Buffer} imageBuffer - The image file buffer
 * @param {string} mimeType - MIME type of the image
 * @returns {Promise<string>} - Extracted text from image
 */
async function extractTextFromImage(imageBuffer, mimeType) {
  try {
    // Convert buffer to base64 for Tesseract
    const base64Image = imageBuffer.toString('base64');
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    const result = await Tesseract.recognize(
      dataUrl,
      'eng', // English language
      {
        logger: m => console.log(m), // Optional: log progress
        errorHandler: err => console.error('OCR Error:', err)
      }
    );

    return result.data.text;
  } catch (error) {
    throw new Error(`Failed to extract text from image: ${error.message}`);
  }
}

/**
 * Extract text from image with custom configuration
 * @param {Buffer} imageBuffer - The image file buffer
 * @param {string} mimeType - MIME type of the image
 * @param {Object} options - OCR options
 * @returns {Promise<string>} - Extracted text from image
 */
async function extractTextFromImageWithOptions(imageBuffer, mimeType, options = {}) {
  try {
    const base64Image = imageBuffer.toString('base64');
    const dataUrl = `data:${mimeType};base64,${base64Image}`;

    const defaultOptions = {
      lang: 'eng',
      logger: m => console.log(m),
      errorHandler: err => console.error('OCR Error:', err),
      ...options
    };

    const result = await Tesseract.recognize(dataUrl, defaultOptions.lang, defaultOptions);
    return result.data.text;
  } catch (error) {
    throw new Error(`Failed to extract text from image: ${error.message}`);
  }
}

/**
 * Get supported languages for OCR
 * @returns {Promise<Array>} - List of supported languages
 */
async function getSupportedLanguages() {
  try {
    const languages = await Tesseract.getLanguages();
    return languages;
  } catch (error) {
    console.error('Failed to get supported languages:', error);
    return ['eng']; // Default to English
  }
}

module.exports = {
  extractTextFromImage,
  extractTextFromImageWithOptions,
  getSupportedLanguages
};
