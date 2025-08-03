console.log('Testing Node.js setup...');

// Test basic imports
try {
  const express = require('express');
  console.log('✅ Express imported successfully');
} catch (error) {
  console.log('❌ Express import failed:', error.message);
}

// Test Gemini AI import
try {
  const { GoogleGenerativeAI } = require('@google/generative-ai');
  console.log('✅ GoogleGenerativeAI imported successfully');
} catch (error) {
  console.log('❌ GoogleGenerativeAI import failed:', error.message);
}

console.log('Test completed'); 