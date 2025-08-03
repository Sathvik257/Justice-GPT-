import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    message: 'Server is working!',
    timestamp: new Date().toISOString()
  });
});

// Simple analyze endpoint (without AI)
app.post('/api/analyze-case', async (req, res) => {
  try {
    console.log('📥 Received request to analyze case');
    const { caseInfo, userRole } = req.body;
    
    if (!caseInfo || !caseInfo.incidentType || !caseInfo.description) {
      console.log('❌ Missing required case information');
      return res.status(400).json({ 
        error: 'Missing required case information' 
      });
    }

    console.log('✅ Valid case info received');
    console.log('Case info:', caseInfo);
    console.log('User role:', userRole);

    // Mock response for testing
    const mockAnalysis = `# Legal Analysis

## Case Summary
This appears to be a ${caseInfo.incidentType} case that occurred on ${caseInfo.date} in ${caseInfo.location}.

## Analysis
Based on the description: "${caseInfo.description}"

This is a test response to verify the server is working properly.

## Next Steps
1. Contact a lawyer
2. Gather evidence
3. File appropriate documentation

*This is a test response - the AI integration will be added once the basic server is confirmed working.*`;

    res.json({ 
      success: true, 
      analysis: mockAnalysis,
      userRole,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('❌ Analysis error:', error);
    res.status(500).json({ 
      error: 'Failed to analyze case',
      message: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Simple test server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔍 API endpoint: http://localhost:${PORT}/api/analyze-case`);
}); 