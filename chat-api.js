// Gemini Chat API Proxy for Portfolio Chatbot
require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');
const cors = require('cors');
const { GoogleGenAI } = require("@google/genai");

const app = express();
app.use(express.json());
app.use(cors());

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = process.env.GEMINI_API_URL || 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

// Gemini client using API key from env
const ai = new GoogleGenAI({});

// Health check
app.get('/api/chat/status', (req, res) => {
  res.json({
    services: {
      gemini: GEMINI_API_KEY ? 'available' : 'unavailable',
      openai: 'unavailable'
    }
  });
});

// Chat message endpoint
app.post('/api/chat/message', async (req, res) => {
  const { message, userContext } = req.body;
  if (!GEMINI_API_KEY) {
    return res.status(500).json({ message: 'Gemini API key not configured.' });
  }
  try {
    const geminiRes = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          { role: 'user', parts: [{ text: message }] },
          userContext ? { role: 'user', parts: [{ text: JSON.stringify(userContext) }] } : null
        ].filter(Boolean)
      })
    });
    const geminiData = await geminiRes.json();
    const aiMessage = geminiData.candidates?.[0]?.content?.parts?.[0]?.text || 'Sorry, no response from Gemini.';
    res.json({
      message: aiMessage,
      service: 'gemini',
      isAIResponse: true,
      suggestions: []
    });
  } catch (err) {
    res.status(500).json({ message: 'Gemini API error', error: err.message });
  }
});

// Test Gemini 2.5 Flash model endpoint
app.get('/api/chat/test', async (req, res) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "Explain how AI works in a few words",
    });
    res.json({ text: response.text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 8081;
app.listen(PORT, () => {
  console.log(`Gemini Chat API server running on port ${PORT}`);
});
