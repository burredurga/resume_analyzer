const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
app.use(cors());
const upload = multer({ dest: 'uploads/' });

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.post('/analyze-pdf', upload.single('pdfFile'), async (req, res) => {
  try {
    const dataBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(dataBuffer);
    const resumeText = pdfData.text;

    // Simulated AI response
    const aiResponse = {
      name: "Durga Rao Burre",
      email: "durgaraodurga0629@gmail.com",
      phone: "+91 9182629362",
      linkedin: "http://linkedin.com/in/durgarao-burre-518aba26b",
      summary: "Seeking an entry-level software developer role to apply academic programming skills in active projects, aiming to learn from experienced professionals and contribute effectively to innovative solutions.",
      education: [
        { degree: "Bachelor of Technology", institution: "Aditya Engineering College", year: "2021–2025", cgpa: 7.1 },
        { degree: "Board of Intermediate Education", institution: "SFS Junior College", year: "2019–2021", cgpa: 8.0 }
      ],
      work_experience: [
        {
          company: "Campalin Innovations",
          role: "Intern",
          duration: "May 2023 – June 2023",
          achievements: [
            "Developed and optimized machine learning models to predict stock prices, yielding a 15% enhancement in accuracy.",
            "Utilized cutting-edge AI techniques to analyze market dynamics, improving prediction reliability."
          ]
        }
      ],
      projects: [
        {
          name: "Voice Based Email For Blind",
          date: "Sep 2023",
          description: [
            "Implemented speech recognition technology achieving 95% accuracy for hands-free email composition and management.",
            "Engineered natural language understanding increasing user efficiency."
          ]
        },
        {
          name: "Retail insight generator",
          date: "Feb 2024",
          description: [
            "Developed an End-to-End LLM project for retail (t-shirt store).",
            "Leveraged SQL DB chain and few-shot learning to build a robust Q&A system."
          ]
        }
      ],
      certifications: [
        "Ethical Hacking Mega Workshop - Cyber Security Specialist",
        "APSSDC-Python",
        "Amazon Web Services on AWS-Nxt Wave",
        "Programming Essentials in Python – Cisco",
        "Automation Anywhere Certified Essentials RPA Professional"
      ],
      skills: {
        technical: ["Python", "C++", "HTML", "CSS", "JavaScript", "Node.js", "React.js", "SQL", "AWS", "Azure", "Cyber Security", "Data Structures Algorithms", "Java Spring Boot", "Django"],
        soft: []
      },
      rating: 7,
      improvement: "Add measurable results in projects and work. Highlight soft skills explicitly.",
      upskill: ["Cloud Architecture", "Machine Learning Advanced Topics", "DevOps Tools"]
    };

    await pool.query(
      'INSERT INTO resumes (file_name, analysis) VALUES ($1, $2)',
      [req.file.originalname, JSON.stringify(aiResponse)]
    );

    res.json(aiResponse);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "An error occurred while processing the resume." });
  }
});

app.get('/history', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, file_name, analysis FROM resumes ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch history." });
  }
});

app.get('/resume/:id', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM resumes WHERE id = $1', [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ error: "Resume not found" });
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Could not fetch resume details." });
  }
});

app.listen(3000, () => console.log("Server started on port 3000"));
