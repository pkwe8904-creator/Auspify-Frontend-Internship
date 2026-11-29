const searchForm = document.getElementById('searchForm');
const cityInput = document.getElementById('cityInput');
const statusMessage = document.getElementById('statusMessage');
const weatherCard = document.getElementById('weatherCard');

const cityNameEl = document.getElementById('cityName');
const weatherConditionEl = document.getElementById('weatherCondition');
const temperatureEl = document.getElementById('temperature');
const feelsLikeEl = document.getElementById('feelsLike');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('windSpeed');

// Convert Open-Meteo weather codes into readable text
function getWeatherDescription(code) {
  const weatherCodes = {
    0: 'Clear Sky ☀️',
    1: 'Mainly Clear 🌤️',
    2: 'Partly Cloudy ⛅',
    3: 'Overcast ☁️',
    45: 'Foggy 🌫️',
    48: 'Rime Fog 🌫️',
    51: 'Light Drizzle 🌦️',
    61: 'Slight Rain 🌧️',
    63: 'Moderate Rain 🌧️',
    65: 'Heavy Rain ⛈️',
    71: 'Snowfall ❄️',
    80: 'Rain Showers 🌦️',
    95: 'Thunderstorm ⛈️'
  };
  return weatherCodes[code] || 'Cloudy ☁️';
}

async function fetchWeather(city) {
  statusMessage.textContent = 'Fetching live weather data...';
  statusMessage.className = 'status-msg loading';
  weatherCard.classList.add('hidden');

  try {
    // 1. Get city coordinates using Geocoding API
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`
    );
    const geoData = await geoRes.json();

    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${city}" not found. Please check the spelling.`);
    }

    const { name, country, latitude, longitude } = geoData.results[0];

    // 2. Fetch live weather using coordinates
    const weatherRes = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code`
    );
    const weatherData = await weatherRes.json();
    const current = weatherData.current;

    // 3. Update the UI dynamically
    cityNameEl.textContent = `${name}, ${country}`;
    weatherConditionEl.textContent = getWeatherDescription(current.weather_code);
    temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
    feelsLikeEl.textContent = `${Math.round(current.apparent_temperature)}°C`;
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windSpeedEl.textContent = `${current.wind_speed_10m} km/h`;

    statusMessage.textContent = '';
    weatherCard.classList.remove('hidden');
  } catch (error) {
    statusMessage.textContent = error.message || 'Something went wrong. Please try again.';
    statusMessage.className = 'status-msg error';
  }
}

// Handle form submission
searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});

// Load default city on startup
fetchWeather('Bengaluru');