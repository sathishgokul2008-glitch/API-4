const apiKey = "a0ddbbc62d74269ae529600cd678ce1a";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const weatherResult = document.getElementById("weatherResult");
const recentSearchesDiv = document.getElementById("recentSearches");


let recentCities = JSON.parse(localStorage.getItem("recentCities")) || [];

displayRecentCities();


searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if(city === "") return;

    getWeather(city);
});


function getWeather(city){

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
    .then(response => response.json())
    .then(data => {

        if(data.cod === "404"){
            weatherResult.innerHTML = "City not found";
            return;
        }

        const temp = data.main.temp;
        const description = data.weather[0].description;
        const cityName = data.name;

        weatherResult.innerHTML = `
            <h2>${cityName}</h2>
            <p>Temperature: ${temp} °C</p>
            <p>Weather: ${description}</p>
        `;

        saveCity(cityName);

    })
    .catch(error=>{
        console.error(error);
    });

}


function saveCity(city){

    localStorage.setItem("lastCity", city);

    if(!recentCities.includes(city)){
        recentCities.unshift(city);
    }

    if(recentCities.length > 5){
        recentCities.pop();
    }

    localStorage.setItem("recentCities", JSON.stringify(recentCities));

    displayRecentCities();
}



function displayRecentCities(){

    recentSearchesDiv.innerHTML = "";

    recentCities.forEach(city => {

        const btn = document.createElement("button");
        btn.textContent = city;

        btn.addEventListener("click", ()=>{
            getWeather(city);
        });

        recentSearchesDiv.appendChild(btn);

    });

}



window.addEventListener("load", () => {

    const lastCity = localStorage.getItem("lastCity");

    if(lastCity){
        getWeather(lastCity);
    }

});