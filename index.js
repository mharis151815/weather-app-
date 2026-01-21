function getWeather() {
    const city = document.getElementById("city").value;

    // Step 1: City → Latitude & Longitude
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
        .then(res => res.json())
        .then(data => {
            if (!data.results) {
                document.getElementById("result").innerText = "City not found";
                return;
            }

            const lat = data.results[0].latitude;
            const lon = data.results[0].longitude;

            // Step 2: Weather from lat & lon
            return fetch(
              `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
            );
        })
        .then(res => res.json())
        .then(weather => {
            document.getElementById("result").innerText =
                "Temperature: " + weather.current_weather.temperature + "°C";
        })
        .catch(() => {
            document.getElementById("result").innerText = "Error loading weather";
        });
}
// 🌤 READY MADE WEATHER IMAGES
const images = [
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9", // Sunny
    "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31", // Cloudy
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29", // Rain
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d", // Night
    "https://images.unsplash.com/photo-1483729558449-99ef09a8c325"  // Snow
];

let imgIndex = 0;
let position = 0;
let direction = 1;

const bg = document.getElementById("bg");

// change background image
function changeImage() {
    bg.style.backgroundImage = `url(${images[imgIndex]})`;
    imgIndex = (imgIndex + 1) % images.length;
}

// right-left animation
function animateBg() {
    position += 0.3 * direction;

    if (position > 70 || position < -70) {
        direction *= -1;
    }

    bg.style.backgroundPosition = `${position}px center`;
    requestAnimationFrame(animateBg);
}

// start
changeImage();
setInterval(changeImage, 5000);
animateBg();


