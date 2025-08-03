const http = require('http');

const server = http.createServer((req, res) => {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }
  
  if (req.url === '/api/health' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ 
      status: 'healthy',
      message: 'Simple server is working!',
      timestamp: new Date().toISOString()
    }));
    return;
  }
  
  if (req.url === '/api/analyze-case' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      try {
        const { caseInfo, userRole } = JSON.parse(body);
        
        console.log('Received request:', { caseInfo, userRole });
        
        let analysis = '';
        if (userRole === 'lawyer') {
          analysis = `# Professional Legal Analysis

## Case Classification
**Case Type**: ${caseInfo.incidentType}
**Date**: ${caseInfo.date}
**Location**: ${caseInfo.location}

## Relevant IPC Sections
- **Section 299**: Culpable Homicide
- **Section 300**: Murder
- **Section 302**: Punishment for Murder
- **Section 304**: Culpable Homicide Not Amounting to Murder
- **Section 307**: Attempt to Murder
- **Section 392**: Punishment for Robbery
- **Section 397**: Robbery with Attempt to Cause Death

## Detailed Analysis
This is a detailed legal analysis for professional lawyers with specific IPC sections and legal precedents.`;
        } else {
          analysis = `# Legal Information

## What Type of Case is This?
This appears to be a ${caseInfo.incidentType} case that happened on ${caseInfo.date} in ${caseInfo.location}.

## What Laws Apply?
Based on your description: "${caseInfo.description}"

**Main Law**: Indian Penal Code (IPC)
- **Murder**: If someone intentionally kills another person
- **Attempt to Murder**: If someone tries to kill but doesn't succeed
- **Robbery**: If someone steals using force or threat

## What You Should Do Next
1. Contact the police immediately
2. File a police complaint (FIR)
3. Consider hiring a lawyer
4. Keep all evidence safe

*This is basic legal information. For specific legal advice, please consult a qualified lawyer.*`;
        }
        
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
          success: true, 
          analysis: analysis,
          userRole,
          timestamp: new Date().toISOString()
        }));
        
      } catch (error) {
        console.error('Error:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ 
          error: 'Failed to analyze case',
          message: error.message
        }));
      }
    });
    return;
  }
  
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(5000, () => {
  console.log('🚀 Simple test server running on port 5000');
  console.log('📊 Health check: http://localhost:5000/api/health');
  console.log('🔍 API endpoint: http://localhost:5000/api/analyze-case');
}); 