require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const multer = require('multer');
const { PDFParse } = require('pdf-parse');
const { getRoast } = require('./roastService');
const { roastLimiter } = require('./rateLimit');

const app = express();
const PORT = process.env.PORT || 3001;

// Multer setup for file uploads (in-memory)
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Basic profanity/abuse check
const containsAbuse = (text) => {
  const badWords = ['abuse', 'offensive', 'racist', 'sexist'];
  return badWords.some(word => text.toLowerCase().includes(word));
};

// Routes
app.post('/api/roast', roastLimiter, upload.single('resumeFile'), async (req, res) => {
  try {
    let resumeText = req.body.resumeText;

    // Handle File Upload (PDF)
    if (req.file) {
      if (req.file.mimetype !== 'application/pdf') {
        return res.status(400).json({ error: "Beta, only PDF files are allowed. Sharma ji ka beta uses PDF." });
      }
      const parser = new PDFParse({ data: req.file.buffer });
      const result = await parser.getText();
      resumeText = result.text;
    }

    // Validation
    if (!resumeText || resumeText.trim().length < 50) {
      return res.status(400).json({ 
        error: "Beta, resume is too short. Sharma ji ka beta writes better than this." 
      });
    }

    if (resumeText.length > 10000) {
      return res.status(400).json({ 
        error: "Arre yaar, itna bada resume? Who will read this? Keep it under 10k chars." 
      });
    }

    if (containsAbuse(resumeText)) {
      return res.status(400).json({ 
        error: "Arre yaar, keep it professional. No bad words allowed!" 
      });
    }

    const roast = await getRoast(resumeText, req.body.persona);
    res.json(roast);
  } catch (error) {
    console.error('Server Error:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.send('Uncle is watching your resume... (API is running)');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
