const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname)); // This serves style.css, index.html, etc. // Serve signup.html

// MongoDB Atlas Connection (You'll get this URL in next step)
const MONGO_URI = "mongodb+srv://findsyadminbmv!U#L3uu..6Kw@cluster0.rf93lbw.mongodb.net/findsy"; // ← REPLACE LATER

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// Talent Schema
const talentSchema = new mongoose.Schema({
  name: String,
  skill: String,
  email: String,
  portfolio: String,
  bio: String,
  date: { type: Date, default: Date.now }
});

const Talent = mongoose.model('Talent', talentSchema);

// API: Sign Up
app.post('/api/signup', async (req, res) => {
  try {
    const talent = new Talent(req.body);
    await talent.save();
    res.json({ message: 'You’re in! Your profile is live on Findsy!' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving data' });
  }
});

// Session storage (in memory - for demo)
const sessions = {};

// API: Sign In
app.post('/api/signin', async (req, res) => {
  try {
    const { email } = req.body;
    const talent = await Talent.findOne({ email });
    if (!talent) return res.status(401).json({ error: 'User not found' });

    const sessionId = Math.random().toString(36).substring(7);
    sessions[sessionId] = talent._id;

    res.json({ 
      message: 'Signed in!', 
      sessionId,
      talent: {
        name: talent.name,
        skill: talent.skill,
        bio: talent.bio,
        portfolio: talent.portfolio
      }
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// API: Get My Dashboard (Protected)
app.get('/api/dashboard', async (req, res) => {
  const sessionId = req.headers.authorization;
  const userId = sessions[sessionId];
  if (!userId) return res.status(401).json({ error: 'Not signed in' });

  const talent = await Talent.findById(userId);
  res.json(talent);
});

// Serve static files
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'signup.html'));
});


// API: Get Single Talent by ID
app.get('/api/talent/:id', async (req, res) => {
  try {
    const talent = await Talent.findById(req.params.id);
    if (!talent) return res.status(404).json({ error: 'Talent not found' });
    res.json(talent);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});