const express = require('express');
const path = require('path');
const https = require('https');

const app = express();
const PORT = 3000;

// Serve static files (HTML, CSS, JS) from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// API route: fetch word from Free Dictionary API
app.get('/api/word/:word', async (req, res) => {
  const word = req.params.word;

  if (!word || word.trim() === '') {
    return res.status(400).json({ error: 'Please enter a word' });
  }

  const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`;

  https
    .get(url, (apiRes) => {
      let data = '';
      apiRes.on('data', (chunk) => (data += chunk));
      apiRes.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          res.json(parsed);
        } catch (err) {
          res.status(500).json({ error: 'Failed to parse dictionary response' });
        }
      });
    })
    .on('error', (err) => {
      res.status(500).json({ error: 'Could not reach dictionary service' });
    });
});

app.listen(PORT, () => {
  console.log(`Dictionary server running at http://localhost:${PORT}`);
});
