import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/health', (req, res) => {
  console.log('✅ Health check requested');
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

    // Role-based analysis
    let analysis = '';
    
    if (userRole === 'lawyer') {
      // Detailed professional analysis for lawyers
      analysis = `# Professional Legal Analysis

## Case Classification
**Case Type**: ${caseInfo.incidentType}
**Date**: ${caseInfo.date}
**Location**: ${caseInfo.location}

## Relevant IPC Sections

### Primary Sections:
- **Section 299**: Culpable Homicide - Foundation for murder cases
- **Section 300**: Murder - When culpable homicide becomes murder
- **Section 302**: Punishment for Murder - Death or life imprisonment
- **Section 304**: Culpable Homicide Not Amounting to Murder

### Attempt Cases:
- **Section 307**: Attempt to Murder - Up to 10 years imprisonment
- **Section 308**: Attempt to Commit Culpable Homicide

### Related Offenses:
- **Section 392**: Punishment for Robbery
- **Section 397**: Robbery with Attempt to Cause Death or Grievous Hurt

## Detailed Legal Analysis

### Mens Rea Elements:
- Intention to cause death
- Knowledge that act is likely to cause death
- Absence of lawful excuse

### Actus Reus Elements:
- Causing death of another person
- Voluntary act or omission
- Causal connection between act and death

### Evidence Requirements:
1. Medical evidence of cause of death
2. Witness testimony
3. Forensic evidence
4. Motive and opportunity

## Procedural Aspects
- **Jurisdiction**: Sessions Court
- **Limitation**: No limitation period for murder
- **Bail**: Generally not granted for murder
- **Trial**: Warrant case procedure

## Legal Precedents
- State of Maharashtra v. Sukhdev Singh (1992)
- K.M. Nanavati v. State of Maharashtra (1962)
- State of Punjab v. Gurmit Singh (1996)

## Professional Action Plan
1. **Immediate Steps**:
   - File FIR under appropriate sections
   - Preserve crime scene evidence
   - Collect witness statements

2. **Investigation Phase**:
   - Coordinate with police investigation
   - Review forensic reports
   - Analyze CCTV footage if available

3. **Trial Preparation**:
   - Prepare charge sheet
   - Organize evidence presentation
   - Prepare witness examination

## Constitutional Implications
- **Article 21**: Right to Life and Personal Liberty
- **Article 14**: Right to Equality
- **Article 20**: Protection against double jeopardy

*This analysis is based on the Indian Penal Code and relevant case law.*`;
    } else {
      // Simple analysis for common people
      analysis = `# Legal Information

## What Type of Case is This?
This appears to be a ${caseInfo.incidentType} case that happened on ${caseInfo.date} in ${caseInfo.location}.

## What Laws Apply?
Based on your description: "${caseInfo.description}"

**Main Law**: Indian Penal Code (IPC)
- **Murder**: If someone intentionally kills another person
- **Attempt to Murder**: If someone tries to kill but doesn't succeed
- **Robbery**: If someone steals using force or threat

## What This Means for You
- This is a serious criminal case
- The police will investigate thoroughly
- The accused can face severe punishment if found guilty
- You may need to testify in court

## What You Should Do Next
1. **Immediate Actions**:
   - Contact the police immediately
   - Don't touch or move anything at the scene
   - Get medical help if anyone is injured

2. **Legal Steps**:
   - File a police complaint (FIR)
   - Keep copies of all documents
   - Consider hiring a lawyer

3. **Important Reminders**:
   - Tell the truth to police and in court
   - Keep all evidence safe
   - Don't discuss the case publicly

## Safety Warnings
- Don't confront the accused yourself
- Keep yourself and family safe
- Follow police instructions carefully
- Don't take matters into your own hands

*This is basic legal information. For specific legal advice, please consult a qualified lawyer.*`;
    }

    console.log('✅ Sending role-based analysis response');
    res.json({ 
      success: true, 
      analysis: analysis,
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

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Working server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔍 API endpoint: http://localhost:${PORT}/api/analyze-case`);
  console.log('✅ Server is ready to receive requests!');
}); 