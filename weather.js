
//api keys
//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}
//407f0473716e6c9b0ad7eba4ba24ed04

const apikey = "407f0473716e6c9b0ad7eba4ba24ed04";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weathericon = document.querySelector(".weather-icon");


async function checkweather(city) {
    const response = await fetch(apiurl + city + `&appid=${apikey}`);

    if (response.status == 404) {
        document.querySelector(".error").style.display = "block";
        document.querySelector(".weather").style.display = "none";
    }
    else {
        var data = await response.json();

        console.log(data);

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity;
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

        if (data.weather[0].main == "Clouds") {
            weathericon.src = "Assets/cloudy.svg";
        }
        else if (data.weather[0].main == "Rain") {
            weathericon.src = "Assets/rain.svg";
        }
        else if (data.weather[0].main == "Clear") {
            weathericon.src = "Assets/clear.svg";
        }
        else if (data.weather[0].main == "Mist") {
            weathericon.src = "Assets/mist.svg";
        }
        else if (data.weather[0].main == "Snow") {
            weathericon.src = "Assets/snow.svg";
        }
        else if (data.weather[0].main == "Drizzle") {
            weathericon.src = "Assets/drizzle.svg";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";
    }
}

searchbtn.addEventListener("click", () => {
    checkweather(searchbox.value);
})

