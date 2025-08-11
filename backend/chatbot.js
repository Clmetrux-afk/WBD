const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Google AI for chatbot
let genAI, model;

try {
  const apiKey = process.env.GOOGLE_API_KEY
    || process.env.GENAI_API_KEY
    || process.env.GOOGLE_GENERATIVE_AI_API_KEY;

  if (apiKey) {
    genAI = new GoogleGenerativeAI(apiKey);
    const modelName = process.env.GOOGLE_GENAI_MODEL || 'gemini-1.5-pro';
    model = genAI.getGenerativeModel({ model: modelName });
    console.log('Chatbot AI initialized successfully');
  } else {
    console.warn('Chatbot AI not configured: missing GOOGLE_API_KEY. Falling back to local responses.');
    genAI = null;
    model = null;
  }
} catch (error) {
  console.warn('Google AI not properly configured for chatbot.');
  console.error('Chatbot initialization error:', error.message);
  genAI = null;
  model = null;
}

// Store chat sessions for conversation history
const chatSessions = new Map();

/**
 * Get or create a chat session for a specific report
 * @param {string} reportId - Unique identifier for the report
 * @returns {Object} - Chat session
 */
function getChatSession(reportId) {
  if (!chatSessions.has(reportId)) {
    try {
      const chat = model.startChat({
        history: [],
        generationConfig: {
          maxOutputTokens: 2000,
          temperature: 0.7,
        },
      });
      chatSessions.set(reportId, chat);
      console.log(`Created new chat session for report: ${reportId}`);
    } catch (error) {
      console.error('Error creating chat session:', error);
      return null;
    }
  }
  return chatSessions.get(reportId);
}

/**
 * Generate chatbot response for questions about analyzed reports
 * @param {string} question - User's question about the report
 * @param {Object} reportAnalysis - The analyzed report data
 * @param {string} extractedText - Original extracted text from the report
 * @param {Array} conversationHistory - Previous conversation messages
 * @returns {Promise<Object>} - Chatbot response
 */
async function generateChatbotResponse(question, reportAnalysis, extractedText, conversationHistory = []) {
  try {
    if (!model) {
      return {
        success: false,
        error: 'Chatbot service not configured. Please set up Google Cloud credentials.',
        response: 'I apologize, but the chatbot service is currently unavailable. Please contact support for assistance.'
      };
    }

    const reportId = reportAnalysis.reportId || `report_${Date.now()}`;
    const chat = getChatSession(reportId);

    if (!chat) {
      return {
        success: false,
        error: 'Failed to create chat session',
        response: 'I apologize, but I encountered an error while creating the chat session. Please try again.'
      };
    }

    // Create comprehensive context from the report analysis
    const reportContext = `
MEDICAL REPORT ANALYSIS CONTEXT:

REPORT ID: ${reportId}
ANALYSIS DATE: ${new Date().toISOString()}

REPORT SUMMARY:
${reportAnalysis.analysis?.summary || 'No summary available'}

KEY FINDINGS:
${reportAnalysis.analysis?.keyFindings ? JSON.stringify(reportAnalysis.analysis.keyFindings, null, 2) : 'No key findings available'}

PATIENT INFORMATION:
${reportAnalysis.analysis?.patientInfo || 'Not specified'}

DOCUMENT TYPE:
${reportAnalysis.analysis?.documentType || 'Medical Report'}

REPORT DATE:
${reportAnalysis.analysis?.date || 'Not specified'}

CONFIDENCE LEVEL:
${reportAnalysis.analysis?.confidence || 'High'} - Medical Grade Analysis

ORIGINAL REPORT TEXT (First 2000 characters):
${extractedText ? extractedText.substring(0, 2000) : 'No original text available'}

DOCTOR VERIFICATION:
${reportAnalysis.doctorVerification ? JSON.stringify(reportAnalysis.doctorVerification, null, 2) : 'Not verified'}

CONVERSATION HISTORY:
${conversationHistory.length > 0 ? conversationHistory.map(msg => `${msg.sender}: ${msg.message}`).join('\n') : 'No previous conversation'}
`;

    // Always send the context with every message to ensure the chatbot has full awareness
    const contextPrompt = `
You are a professional healthcare AI assistant chatbot with expertise in medical report analysis. A user has uploaded and analyzed a medical report, and now they have questions about it.

CONTEXT:
${reportContext}

INSTRUCTIONS:
1. Answer questions based ONLY on the provided report analysis and context
2. Be professional, accurate, and helpful
3. If the question cannot be answered from the available information, say so clearly
4. Provide medical insights but always recommend consulting healthcare professionals for medical decisions
5. Use clear, understandable language
6. If the question is about specific values or findings, reference them from the analysis
7. KEEP RESPONSES CONCISE - MAXIMUM 100 WORDS
8. If the question is about risks or recommendations, emphasize the importance of professional medical consultation
9. Always be helpful and provide actionable insights when possible
10. Maintain conversation context and refer to previous questions when relevant
11. If asked about specific medical values, explain what they mean in simple terms
12. Always remind users to consult with healthcare professionals for medical decisions
13. Be empathetic and understanding of patient concerns
14. Provide evidence-based information when possible
15. Use bullet points or numbered lists when appropriate for better readability
16. Avoid medical jargon - use simple, clear language
17. Focus on the most important information first

Current user question: ${question}

Please provide a concise, helpful response (maximum 100 words) based on the report context and the user's question.
`;

    try {
      // Send the context prompt to ensure full awareness
      await chat.sendMessage(contextPrompt);
      console.log('Context prompt sent for conversation:', reportId);
    } catch (error) {
      console.error('Error sending context prompt:', error);
    }

    // Send the user's question
    console.log(`Sending question to chat for report ${reportId}: ${question.substring(0, 50)}...`);
    const result = await chat.sendMessage(question);
    const response = await result.response;
    const text = response.text();

    // Limit response to 100 words maximum
    let limitedResponse = text.trim();
    const words = limitedResponse.split(/\s+/);
    if (words.length > 100) {
      limitedResponse = words.slice(0, 100).join(' ') + '...';
    }

    console.log('Chatbot response generated successfully for report:', reportId);

    return {
      success: true,
      response: limitedResponse,
      timestamp: new Date().toISOString(),
      question: question,
      reportId: reportId,
      conversationHistory: conversationHistory
    };

  } catch (error) {
    console.error('Chatbot error:', error);
    return {
      success: false,
      error: error.message,
      response: 'I apologize, but I encountered an error while processing your question. Please try again or contact support.'
    };
  }
}

/**
 * Generate follow-up questions based on the report analysis
 * @param {Object} reportAnalysis - The analyzed report data
 * @returns {Promise<Array>} - List of suggested questions
 */
async function generateFollowUpQuestions(reportAnalysis) {
  try {
    if (!model) {
      return [
        "What are the key findings in my report?",
        "Are there any concerning values I should discuss with my doctor?",
        "What do these results mean for my health?",
        "Should I schedule a follow-up appointment?",
        "Are there any lifestyle changes I should consider?"
      ];
    }

    const prompt = `
Based on the following medical report analysis, generate 5-7 relevant follow-up questions that a patient might want to ask:

REPORT ANALYSIS:
${JSON.stringify(reportAnalysis, null, 2)}

Generate questions that are:
1. Relevant to the specific findings in the report
2. Helpful for understanding the results
3. Appropriate for a patient to ask
4. Focused on key concerns or important values
5. Written in simple, clear language
6. Specific to the medical content in the report
7. Designed to help patients understand their health better

Return only the questions as a JSON array, like:
["Question 1?", "Question 2?", "Question 3?", "Question 4?", "Question 5?"]
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON from the response
    try {
      const jsonMatch = text.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const questions = JSON.parse(jsonMatch[0]);
        // Ensure we return an array of strings
        return Array.isArray(questions) ? questions : questions.split(',').map(q => q.trim().replace(/^["']|["']$/g, ''));
      } else {
        // Fallback questions
        return [
          "What are the key findings in my report?",
          "Are there any concerning values I should discuss with my doctor?",
          "What do these results mean for my health?",
          "Should I schedule a follow-up appointment?",
          "Are there any lifestyle changes I should consider?"
        ];
      }
    } catch (parseError) {
      console.error('Error parsing follow-up questions:', parseError);
      return [
        "What are the key findings in my report?",
        "Are there any concerning values I should discuss with my doctor?",
        "What do these results mean for my health?",
        "Should I schedule a follow-up appointment?",
        "Are there any lifestyle changes I should consider?"
      ];
    }

  } catch (error) {
    console.error('Follow-up questions error:', error);
    return [
      "What are the key findings in my report?",
      "Are there any concerning values I should discuss with my doctor?",
      "What do these results mean for my health?",
      "Should I schedule a follow-up appointment?",
      "Are there any lifestyle changes I should consider?"
    ];
  }
}

/**
 * Clear chat session for a specific report
 * @param {string} reportId - Unique identifier for the report
 */
function clearChatSession(reportId) {
  if (chatSessions.has(reportId)) {
    chatSessions.delete(reportId);
    console.log(`Cleared chat session for report: ${reportId}`);
  }
}

module.exports = {
  generateChatbotResponse,
  generateFollowUpQuestions,
  clearChatSession
};
