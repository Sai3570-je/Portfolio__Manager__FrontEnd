// Gemini Chat API Proxy for Portfolio Chatbot
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(express.json());
app.use(cors());

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const PORT = process.env.PORT || 8081;

// Initialize Gemini AI
let genAI = null;
let model = null;

function initializeGemini() {
  try {
    if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
      console.error('⚠️  GEMINI_API_KEY not configured in .env file');
      return false;
    }
    genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log('✅ Gemini AI initialized successfully');
    return true;
  } catch (error) {
    console.error('❌ Failed to initialize Gemini AI:', error.message);
    return false;
  }
}

const isGeminiAvailable = initializeGemini();

// Financial advisor system prompt
const SYSTEM_CONTEXT = `You are a professional investment advisor for a portfolio tracking application.

Guidelines:
- Provide clear, concise, and practical financial advice
- Focus on diversification, risk management, and long-term investing
- Be professional but conversational
- Avoid making specific guarantees or promises
- If asked about specific stocks, provide balanced analysis
- Consider the user's portfolio context when providing advice
- Keep responses under 150 words for better readability

Your goal is to help users make informed investment decisions.`;

// Health check endpoint
app.get('/api/chat/status', (req, res) => {
  res.json({
    status: 'online',
    services: {
      gemini: isGeminiAvailable ? 'available' : 'unavailable',
      openai: 'unavailable'
    },
    timestamp: new Date().toISOString()
  });
});

// Chat message endpoint
app.post('/api/chat/message', async (req, res) => {
  const { message, userContext } = req.body;

  if (!message || message.trim().length === 0) {
    return res.status(400).json({
      message: 'Message cannot be empty.',
      service: 'error'
    });
  }

  // Check if Gemini is available
  if (!isGeminiAvailable || !model) {
    return res.json({
      message: getDefaultResponse(message, userContext),
      service: 'default',
      isAIResponse: false,
      suggestions: []
    });
  }

  try {
    // Build context-aware prompt
    let fullPrompt = SYSTEM_CONTEXT + '\n\n';

    if (userContext && userContext.value) {
      fullPrompt += `User's Portfolio Context:\n`;
      fullPrompt += `- Total Value: ${userContext.value}\n`;
      fullPrompt += `- P&L: ${userContext.pnl}\n\n`;
    }

    fullPrompt += `User Question: ${message}`;

    // Generate response with Gemini
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const aiMessage = response.text();

    res.json({
      message: aiMessage,
      service: 'gemini',
      isAIResponse: true,
      suggestions: generateSuggestions(message)
    });

  } catch (error) {
    console.error('❌ Gemini API error:', error.message);

    // Fallback to default response
    res.json({
      message: getDefaultResponse(message, userContext),
      service: 'default',
      isAIResponse: false,
      suggestions: generateSuggestions(message),
      error: 'AI service temporarily unavailable'
    });
  }
});

// Test endpoint
app.get('/api/chat/test', async (req, res) => {
  if (!isGeminiAvailable || !model) {
    return res.status(503).json({
      error: 'Gemini API not available',
      message: 'Please configure GEMINI_API_KEY in .env file'
    });
  }

  try {
    const result = await model.generateContent("Explain how AI works in a few words");
    const response = await result.response;
    res.json({
      success: true,
      text: response.text(),
      model: 'gemini-1.5-flash'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Ping endpoint for health checks
app.get('/api/chat/ping', (req, res) => {
  res.json({
    status: 'ok',
    uptime: process.uptime(),
    gemini: isGeminiAvailable ? 'connected' : 'disconnected'
  });
});

// Default response generator (fallback when AI is unavailable)
function getDefaultResponse(message, userContext) {
  const msg = message.toLowerCase();

  // Greetings
  if (msg.match(/^(hi|hello|hey|good morning|good afternoon|good evening)$/i)) {
    return "Hello! I'm your portfolio advisor. How can I help you today?";
  }

  // Stock recommendations
  if (msg.includes('stock') || msg.includes('recommend')) {
    return "For stock selection, focus on companies with strong fundamentals, consistent earnings growth, and competitive advantages. Consider diversifying across sectors like technology (MSFT, GOOGL), healthcare (JNJ), and financials (JPM).";
  }

  // Investment advice
  if (msg.includes('invest') || msg.includes('buy')) {
    return "A disciplined investment approach works best. Consider dollar-cost averaging for volatile markets and always align investments with your risk tolerance and time horizon. Diversification is key.";
  }

  // Market analysis
  if (msg.includes('market') || msg.includes('analysis')) {
    return "Current market conditions require careful analysis. Focus on quality companies trading at reasonable valuations. Diversification remains key in uncertain times. Monitor economic indicators and earnings reports.";
  }

  // Portfolio advice
  if (msg.includes('portfolio') || msg.includes('holding')) {
    return "Review your portfolio regularly. Consider rebalancing if any position exceeds 10% of total value. Maintain 8-15 quality positions across different sectors for optimal diversification.";
  }

  // Risk management
  if (msg.includes('risk')) {
    return "Risk management is crucial. Never invest more than 5-10% in any single stock, maintain emergency funds, and diversify across sectors. Your risk capacity should match your investment timeline.";
  }

  // Default
  return "I'm here to help with investment advice, market analysis, and portfolio management. Feel free to ask about specific stocks, market trends, or investment strategies.";
}

// Generate contextual suggestions
function generateSuggestions(message) {
  const msg = message.toLowerCase();

  if (msg.includes('stock') || msg.includes('recommend')) {
    return ['💎 Blue Chip Stocks', '🚀 Growth Stocks', '💰 Dividend Stocks'];
  }

  if (msg.includes('market')) {
    return ['📈 Market Trends', '🏛️ Sector Analysis', '⚠️ Risk Factors'];
  }

  if (msg.includes('portfolio')) {
    return ['📊 Portfolio Analysis', '⚖️ Rebalancing Tips', '🎯 Diversification'];
  }

  return [];
}

// Global error handlers
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  // Don't exit - keep the server running
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
  // Don't exit - keep the server running
});

// Start server
const server = app.listen(PORT, () => {
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║   🤖 Gemini Chat API Server                           ║');
  console.log('╠════════════════════════════════════════════════════════╣');
  console.log(`║   🚀 Server running on port ${PORT}                       ║`);
  console.log(`║   🌐 Status: http://localhost:${PORT}/api/chat/status   ║`);
  console.log(`║   🧪 Test: http://localhost:${PORT}/api/chat/test       ║`);
  console.log(`║   💬 Message: POST http://localhost:${PORT}/api/chat/message ║`);
  console.log('╠════════════════════════════════════════════════════════╣');
  console.log(`║   Gemini AI: ${isGeminiAvailable ? '✅ Connected' : '❌ Disconnected'}                      ║`);
  console.log('╚════════════════════════════════════════════════════════╝');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('📴 SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('✅ HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('\n📴 SIGINT signal received: closing HTTP server');
  server.close(() => {
    console.log('✅ HTTP server closed');
    process.exit(0);
  });
});

