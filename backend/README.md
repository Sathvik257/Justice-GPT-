# Justice GPT Backend

Backend API for Justice GPT with Gemini AI integration for legal case analysis.

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
Create a `.env` file in the backend directory:
```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
NODE_ENV=development
```

### 3. Start the Backend
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The backend will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health`
- Returns backend status and configuration

### Analyze Case
- **POST** `/api/analyze-case`
- Analyzes legal cases using Gemini AI
- **Body:**
  ```json
  {
    "caseInfo": {
      "incidentType": "string",
      "description": "string", 
      "date": "string",
      "location": "string"
    },
    "userRole": "lawyer" | "common"
  }
  ```

## Features

- **Role-based Analysis**: Different analysis levels for lawyers vs common people
- **Gemini AI Integration**: Uses Google's Gemini Pro model for legal analysis
- **CORS Enabled**: Frontend can communicate with backend
- **Error Handling**: Proper error responses and logging
- **Health Monitoring**: Health check endpoint for monitoring

## Development

The backend provides two types of analysis:

1. **Lawyer Analysis**: Deep, professional legal analysis with:
   - Case classification
   - Relevant laws and sections
   - Detailed legal analysis
   - Procedural aspects
   - Legal precedents
   - Professional action plan

2. **Common Person Analysis**: Basic, simple information with:
   - Simple case explanation
   - Basic legal information
   - Practical guidance
   - Next steps
   - Important reminders 