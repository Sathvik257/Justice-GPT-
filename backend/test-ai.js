import { GoogleGenerativeAI } from '@google/generative-ai';

// Test Gemini AI connection
async function testGeminiAI() {
  try {
    const genAI = new GoogleGenerativeAI('AIzaSyBKCTmnFdS3Znz84hHeEfwP0oEuAOpaOdA');
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    console.log('🧪 Testing Gemini AI connection...');

    const prompt = `You are a legal advisor. Please provide a brief response to this test case:

CASE DETAILS:
- Type: Theft
- Description: Someone stole my phone
- Date: 2024-01-15
- Location: Mumbai

Please provide a simple 2-3 sentence response about what type of case this is.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log('✅ Gemini AI is working!');
    console.log('📝 AI Response:', text);
    console.log('🎯 This confirms you will get real AI answers, not pre-written code!');

  } catch (error) {
    console.error('❌ Gemini AI Error:', error);
    console.log('🔧 Please check your API key and internet connection');
  }
}

testGeminiAI(); 