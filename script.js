// script.js - Weather App Logic

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const resultDiv = document.getElementById("weatherResult");
const loadingDiv = document.getElementById("loading");

// Task 2: Weather Data Fetch karna [cite: 559, 560]
// Note: Aap apni real API key yahan use kar sakte hain
async function fetchWeather(city) {
  const apiKey = "YOUR_OPENWEATHER_API_KEY"; // Replace with real key if needed
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  // Task 4: Loading state dikhana
  loadingDiv.classList.remove("hidden");
  resultDiv.innerHTML = "";

  try {
    const response = await fetch(url);

    // Task 5: Error Handling (City not found)
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);

    // Task 7: Last searched city save karna
    localStorage.setItem("lastCity", city);
  } catch (error) {
    resultDiv.innerHTML = `<p class="error">${error.message}</p>`;
  } finally {
    loadingDiv.classList.add("hidden"); // Task 4: Loading hatana
  }
}

// Task 3: Information display karna
function displayWeather(data) {
  resultDiv.innerHTML = `
        <h3>${data.name}</h3>
        <p><strong>Temp:</strong> ${data.main.temp}°C</p>
        <p><strong>Status:</strong> ${data.weather[0].description}</p>
        <p><strong>Humidity:</strong> ${data.main.humidity}%</p>
    `;
}

// Search Button click handler
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) fetchWeather(city);
});

// Task 6: Enter Key Support
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
  }
});

// Task 7: Page reload par last city dikhana
window.onload = () => {
  const lastCity = localStorage.getItem("lastCity");
  if (lastCity) {
    cityInput.value = lastCity;
    fetchWeather(lastCity);
  }
};
