const WEATHER_ICONS = {
  '晴れ': '☀️', '薄い雲': '🌤️', '曇りがち': '⛅',
  '曇り': '☁️', '厚い雲': '☁️', '霧雨': '🌦️',
  '小雨': '🌧️', '雨': '🌧️', '大雨': '⛈️',
  '雷雨': '⛈️', '雪': '❄️', '霧': '🌫️'
};

function getIcon(description) {
  for (const [key, icon] of Object.entries(WEATHER_ICONS)) {
    if (description.includes(key)) return icon;
  }
  return '🌡️';
}

async function fetchWeather() {
  const loading = document.getElementById('loading');
  const weatherCard = document.getElementById('weather-card');
  const errorCard = document.getElementById('error-card');

  try {
    const res = await fetch('/api/weather');
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'データの取得に失敗しました。');
    }

    loading.hidden = true;
    weatherCard.hidden = false;

    const desc = data.weather[0].description;
    document.getElementById('weather-icon').textContent = getIcon(desc);
    document.getElementById('description').textContent = desc;
    document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
    document.getElementById('feels-like').textContent = `${Math.round(data.main.feels_like)}°C`;
    document.getElementById('humidity').textContent = `${data.main.humidity}%`;
    document.getElementById('wind').textContent = `${data.wind.speed} m/s`;
    document.getElementById('temp-range').textContent =
      `${Math.round(data.main.temp_max)}° / ${Math.round(data.main.temp_min)}°`;

    const now = new Date();
    document.getElementById('updated').textContent =
      `更新: ${now.toLocaleDateString('ja-JP')} ${now.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}`;

  } catch (e) {
    loading.hidden = true;
    errorCard.hidden = false;
    document.getElementById('error-message').textContent = e.message;
  }
}

fetchWeather();
