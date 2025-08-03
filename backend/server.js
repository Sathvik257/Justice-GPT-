import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Legal case analysis function
async function analyzeCaseWithGemini(caseInfo, userRole) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    let prompt = '';
    
    if (userRole === 'lawyer') {
      // Professional lawyer analysis - very deep and detailed
      prompt = `You are a senior legal expert providing comprehensive legal analysis for a professional lawyer.

CASE DETAILS:
- Type: ${caseInfo.incidentType}
- Description: ${caseInfo.description}
- Date: ${caseInfo.date}
- Location: ${caseInfo.location}

Please provide a PROFESSIONAL LEGAL ANALYSIS including:

1. **CASE CLASSIFICATION**: Identify all relevant case types and legal categories
2. **RELEVANT LAWS**: List applicable IPC sections, constitutional articles, and other relevant laws
3. **DETAILED LEGAL ANALYSIS**: 
   - Mens rea and actus reus elements
   - Key elements to prove
   - Potential defenses
   - Evidence requirements
4. **PROCEDURAL ASPECTS**: Jurisdiction, limitation periods, filing requirements
5. **LEGAL PRECEDENTS**: Suggest relevant case law and judgments to research
6. **PROFESSIONAL ACTION PLAN**: Comprehensive strategy for case preparation
7. **CONSTITUTIONAL IMPLICATIONS**: Fundamental rights considerations

Format the response in markdown with clear sections and professional legal terminology.`;

    } else {
      // Common person analysis - basic and simple
      prompt = `You are a legal advisor providing basic legal information for a common person.

CASE DETAILS:
- Type: ${caseInfo.incidentType}
- Description: ${caseInfo.description}
- Date: ${caseInfo.date}
- Location: ${caseInfo.location}

Please provide BASIC LEGAL INFORMATION including:

1. **WHAT TYPE OF CASE**: Explain in simple terms what kind of legal issue this is
2. **RELEVANT LAWS**: List applicable laws in simple, easy-to-understand language
3. **WHAT THIS MEANS**: Explain what the laws mean for the person's situation
4. **WHAT TO DO NEXT**: Step-by-step guidance on what actions to take
5. **IMPORTANT REMINDERS**: Safety warnings and practical advice

Use simple, non-technical language. Avoid complex legal jargon. Focus on practical guidance and next steps.`;

    }

    console.log('🤖 Sending request to Google Gemini AI...');
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const aiResponse = response.text();
    console.log('✅ Received response from Gemini AI');
    console.log('📝 AI Response preview:', aiResponse.substring(0, 100) + '...');
    return aiResponse;

  } catch (error) {
    console.error('Gemini AI Error:', error);
    throw new Error('Failed to analyze case with AI');
  }
}

// Routes
app.get('/', (req, res) => {
  res.json({ 
    message: 'Justice GPT Backend API',
    status: 'running',
    version: '1.0.0'
  });
});

// Analyze case endpoint
app.post('/api/analyze-case', async (req, res) => {
  try {
    const { caseInfo, userRole } = req.body;
    
    if (!caseInfo || !caseInfo.incidentType || !caseInfo.description) {
      return res.status(400).json({ 
        error: 'Missing required case information' 
      });
    }

    console.log('Analyzing case for role:', userRole);
    console.log('Case info:', caseInfo);
    console.log('User role type:', typeof userRole);
    console.log('User role value:', userRole);

    const analysis = await analyzeCaseWithGemini(caseInfo, userRole);
    console.log('Analysis completed for role:', userRole);
    console.log('Analysis preview:', analysis.substring(0, 200) + '...');
    
    res.json({ 
      success: true, 
      analysis,
      userRole,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze case',
      message: error.message 
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    geminiApiKey: process.env.GEMINI_API_KEY ? 'configured' : 'missing'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Justice GPT Backend running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔍 API endpoint: http://localhost:${PORT}/api/analyze-case`);
}); 