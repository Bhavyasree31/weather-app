// function getWeather() {
//     const city = document.getElementById("city").value.trim();
//     if (city === "") {
//         alert("Please enter a city name");
//         return;
//     }

//     // First: Convert city name to lat/lon using Open‑Meteo geocoding
//     fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
//         .then(response => response.json())
//         .then(geoData => {
//             if (!geoData.results || geoData.results.length === 0) {
//                 alert("City not found");
//                 return;
//             }

//             const { latitude, longitude } = geoData.results[0];

//             // Now fetch weather using lat/lon
//             return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`);
//         })
//         .then(weatherResp => {
//             if (!weatherResp) return; // Already alerted if no city
//             return weatherResp.json();
//         })
//         .then(weatherData => {
//             if (!weatherData || !weatherData.current_weather) return;

//             document.getElementById("temp").innerText =
//                 `🌡️ Temperature: ${weatherData.current_weather.temperature} °C`;

//             document.getElementById("desc").innerText =
//                 `📍 Weather at your location`;

//             document.getElementById("humidity").innerText = "";
//             document.getElementById("wind").innerText =
//                 `🌬️ Wind Speed: ${weatherData.current_weather.windspeed} m/s`;
//         })
//         .catch(error => {
//             alert("Error fetching data");
//             console.error(error);
//         });
// }

const apiKey = "a96e7ba6f5cf35b32188a8814ddae37d"; // Replace with your real API key

function getWeather() {
    const city = document.getElementById("city").value.trim();
    if (city === "") {
        alert("Please enter a city name");
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error("City not found");
            return response.json();
        })
        .then(data => {
            document.getElementById("temp").innerText = `🌡️ Temperature: ${data.main.temp} °C`;
            document.getElementById("desc").innerText = `☁️ Condition: ${data.weather[0].description}`;
            document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
            document.getElementById("wind").innerText = `🌬️ Wind Speed: ${data.wind.speed} m/s`;
        })
        .catch(error => {
            alert("❌ Error fetching data. Check city name or API key.");
            console.error(error);
        });
}
