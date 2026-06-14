require('dotenv').config();
const express = require('express');
const fetch = require('node-fetch');

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get('/api/weather', async (req, res) => {
  const apiKey = process.env.OPENWEATHER_API_KEY;
  if (!apiKey || apiKey.includes('ここに')) {
    return res.status(500).json({ error: '.env にAPIキーが設定されていません。' });
  }

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=Tokyo&appid=${apiKey}&units=metric&lang=ja`;
    const response = await fetch(url);
    if (!response.ok) {
      const err = await response.json();
      return res.status(response.status).json({ error: err.message || 'APIエラー' });
    }
    const data = await response.json();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: 'サーバーエラー: ' + e.message });
  }
});

app.listen(PORT, () => {
  console.log(`サーバー起動中: http://localhost:${PORT}/weather.html`);
});
