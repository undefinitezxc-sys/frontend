const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=51.9581&longitude=85.9603&current=temperature_2m&timezone=auto';
const statusElement = document.querySelector('#status');
const weatherElement = document.querySelector('#weather-data');

async function loadWeather() {
  statusElement.textContent = 'Загрузка…';
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    weatherElement.textContent = `Температура воздуха: ${data.current.temperature_2m} °C`;
    statusElement.textContent = 'Данные обновлены';
  } catch (error) {
    weatherElement.textContent = 'Не удалось загрузить данные.';
    statusElement.textContent = 'Ошибка запроса';
    console.error('Ошибка fetch-запроса:', error);
  }
}

loadWeather();
