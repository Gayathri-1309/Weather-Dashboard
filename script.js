async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const errorMessage = document.getElementById("errorMessage");

    if (city === "") {
        errorMessage.textContent = "Please enter a city name!";
        return;
    }

    try {

        errorMessage.textContent = "Loading weather...";

        // Get city coordinates
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        // Get weather information
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Display weather information
        document.getElementById("cityName").textContent =
            location.name;

        document.getElementById("temperature").textContent =
            current.temperature_2m + "°C";

        document.getElementById("humidity").textContent =
            current.relative_humidity_2m;

        document.getElementById("wind").textContent =
            current.wind_speed_10m;

        document.getElementById("description").textContent =
            getWeatherDescription(current.weather_code);

        errorMessage.textContent = "";

    } catch (error) {

        errorMessage.textContent = error.message ||
            "Unable to fetch weather. Please try again.";

    }
}

// Convert weather codes into descriptions
function getWeatherDescription(code) {

    if (code === 0) return "Clear Sky ☀️";
    if ([1, 2, 3].includes(code)) return "Partly Cloudy ☁️";
    if ([45, 48].includes(code)) return "Foggy 🌫️";
    if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle 🌦️";
    if ([61, 63, 65, 66, 67].includes(code)) return "Rainy 🌧️";
    if ([71, 73, 75, 77].includes(code)) return "Snowy ❄️";
    if ([80, 81, 82].includes(code)) return "Rain Showers 🌧️";
    if ([95, 96, 99].includes(code)) return "Thunderstorm ⛈️";

    return "Weather information unavailable";
}