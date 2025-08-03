const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ 
    message: 'Basic server is working!',
    timestamp: new Date().toISOString()
  }));
});

server.listen(3001, () => {
  console.log('🚀 Basic test server running on port 3001');
  console.log('📊 Test: http://localhost:3001');
}); 