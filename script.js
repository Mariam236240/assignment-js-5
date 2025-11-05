var  apiKey =  "3040c0d085b74d98987132043253010";
var searchBtn = document.getElementById("searchBtn");
var weatherContainer = document.getElementById("weatherContainer");

searchBtn.addEventListener("click",function  () {
  var city = document.getElementById("cityInput").value.trim();
  if (city === "") return alert("Please enter a city name.");
  getWeather(city);
});

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3&aqi=no&alerts=no`
    );
    const data = await response.json();
    displayWeather(data);
  } catch (error) {
    alert("Error fetching weather data.");
  }
}




function displayWeather(data) {
  weatherContainer.innerHTML = "";
  var days = data.forecast.forecastday;

  for (var i = 0; i < days.length; i++) {
    var day = days[i];
    var date = new Date(day.date);
    var weekday = date.toLocaleDateString('en-US', { weekday: 'long' });

    var card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${weekday}</h3>
      <h4><i class='fa-solid fa-location-dot'></i> ${data.location.name}</h4>
      <img src="https:${day.day.condition.icon}" alt="Weather Icon">
      <div class='temp'>${day.day.avgtemp_c}°C</div>
      <p>${day.day.condition.text}</p>
      <p><i class='fa-solid fa-wind'></i> Wind: ${day.day.maxwind_kph} km/h</p>
      <p><i class='fa-solid fa-droplet'></i> Humidity: ${day.day.avghumidity}%</p>
    `;
    weatherContainer.appendChild(card);
  }
}

