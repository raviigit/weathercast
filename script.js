const apiKey = "63a481b439ffc441197b511c35b4b3c8";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

async function getWeather(city) {

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    const response = await fetch(url);

    if (response.status == 404) {
        document.getElementById("errorMsg").style.display = "block";
        return;
    }

    const data = await response.json();

    document.getElementById("cityName").innerText = data.name;
    document.getElementById("countryLabel").innerText = data.sys.country;

    const temp = Math.round(data.main.temp);

    const tempElement = document.getElementById("tempValue");

    tempElement.innerText = temp;

    if (temp <= 10) {
        tempElement.style.color = "#4da6ff";
    } else if (temp <= 25) {
        tempElement.style.color = "#f5c518";
    } else {
        tempElement.style.color = "#ff5733";
    }

    document.getElementById("feelsLike").innerText = Math.round(data.main.feels_like) + "°C";

    document.getElementById("humidity").innerText = data.main.humidity + "%";

    document.getElementById("windSpeed").innerText = data.wind.speed + " km/h";

    document.getElementById("visibility").innerText = (data.visibility / 1000) + " km";

    document.getElementById("conditionLabel").innerText = data.weather[0].description;
}

searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});