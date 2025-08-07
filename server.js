require('dotenv').config();
const express = require('express');
const axios = require('axios');
const app = express();

const PORT = 3000;

let userData = null;

app.use(express.static('public'));

app.get('/login', (req, res) => {
  const redirectUri = `https://github.com/login/oauth/authorize?client_id=${process.env.CLIENT_ID}&redirect_uri=${process.env.CALLBACK_URL}`;
  res.redirect(redirectUri);
});

app.get('/callback', async (req, res) => {
  const requestToken = req.query.code;

  try {
    const tokenResponse = await axios.post(
      'https://github.com/login/oauth/access_token',
      {
        client_id: process.env.CLIENT_ID,
        client_secret: process.env.CLIENT_SECRET,
        code: requestToken,
      },
      {
        headers: { accept: 'application/json' },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    const userResponse = await axios.get('https://api.github.com/user', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    const reposResponse = await axios.get('https://api.github.com/user/repos', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    userData = {
      user: userResponse.data,
      repos: reposResponse.data,
    };

    res.redirect('/profile.html');

  } catch (error) {
    console.error('Error obtaining token or data:', error.message);
    res.status(500).send('Error authenticating with GitHub.');
  }
});

app.get('/api/github-data', (req, res) => {
  if (userData) {
    res.json(userData);
  } else {
    res.status(404).json({ error: 'No data found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});