const apiKey = "API_SECRET_KEy";

let map;
let marker;

// Initialize Google Map
function initMap() {
  const defaultLocation = { lat: 7.1907, lng: 125.4553 }; // Davao

  map = new google.maps.Map(document.getElementById("map"), {
    center: defaultLocation,
    zoom: 10,
  });

  marker = new google.maps.Marker({
    position: defaultLocation,
    map: map,
  });
}

// Fetch weather
async function getWeather(city) {
  const message = document.getElementById("message");

  if (!city.trim()) {
    message.textContent = "Please enter a city.";
    return;
  }

  message.textContent = "Loading...";

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = await response.json();

    // ❌ Handle API errors properly
    if (data.cod !== 200) {
      throw new Error(data.message);
    }

    // ✅ Display weather
    document.getElementById("cityName").textContent = data.name;
    document.getElementById("temperature").textContent =
      data.main.temp + " °C";
    document.getElementById("description").textContent =
      data.weather[0].description;

    // ✅ Update map
    updateMap(data.coord.lat, data.coord.lon);

    message.textContent = "";

  } catch (error) {
    document.getElementById("cityName").textContent = "-";
    document.getElementById("temperature").textContent = "-";
    document.getElementById("description").textContent = "-";

    message.textContent = error.message;
  }
}

// Update map
function updateMap(lat, lng) {
  const location = { lat: lat, lng: lng };

  map.setCenter(location);
  map.setZoom(12);

  if (marker) marker.setMap(null);

  marker = new google.maps.Marker({
    position: location,
    map: map,
  });
}

// Button click
document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  getWeather(city);
});

// Enter key
document.getElementById("cityInput").addEventListener("keyup", (e) => {
  if (e.key === "Enter") {
    getWeather(e.target.value);
  }
});