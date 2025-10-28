// Sua chave da API do OpenWeatherMap (crie uma conta grátis)
const API_KEY = "911890b8f85d4b532878cdd75fe0ad14";

// Inicializa o mapa
const map = L.map('map').setView([-10.9472, -37.0731], 13); // Aracaju

// Adiciona o mapa base (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap'
}).addTo(map);

// Função para buscar o clima
async function getWeather(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=pt_br&appid=${API_KEY}`;
  const response = await fetch(url);
  const data = await response.json();
  return `${data.name}: ${data.weather[0].description} ${getEmoji(data.weather[0].main)}<br>🌡️ ${data.main.temp}°C`;
}

// Emojis de clima
function getEmoji(condition) {
  const icons = {
    Clear: "☀️",
    Clouds: "☁️",
    Rain: "🌧️",
    Thunderstorm: "⛈️",
    Drizzle: "🌦️",
    Snow: "❄️"
  };
  return icons[condition] || "🌈";
}

// Adiciona marcadores
const locais = [
  { nome: "Aracaju (Você)", lat: -10.9472, lon: -37.0731 },
  { nome: "Praia de Atalaia", lat: -10.9566, lon: -37.0481 },
  { nome: "Museu da Gente Sergipana", lat: -10.9092, lon: -37.0616 },
  { nome: "Parque da Cidade", lat: -10.8814, lon: -37.0733 }
];

// Adiciona os marcadores com informações
locais.forEach(async (local) => {
  const clima = await getWeather(local.lat, local.lon);
  const marker = L.marker([local.lat, local.lon]).addTo(map);
  marker.bindPopup(`<b>${local.nome}</b><br>${clima}`);
});

// Mostrar localização atual do usuário
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const { latitude, longitude } = pos.coords;
    map.setView([latitude, longitude], 13);

    const climaAtual = await getWeather(latitude, longitude);
    const marcador = L.marker([latitude, longitude]).addTo(map);
    marcador.bindPopup(`<b>Sua Localização Atual</b><br>${climaAtual}`).openPopup();
  });
}
