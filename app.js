const API_KEY = "YOUR_API_KEY"

const cityInput = document.getElementById("cityInput")
const searchBtn = document.getElementById("searchBtn")
const weatherDisplay = document.getElementById("weatherDisplay")

async function getWeather(city){

showLoading()

const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`

try{

const response = await axios.get(url)

displayWeather(response.data)

}catch(error){

showError("City not found. Please try again.")

}

}

function displayWeather(data){

weatherDisplay.innerHTML = `
<div class="weather-card">
<h2>${data.name}</h2>
<p><strong>Temperature:</strong> ${data.main.temp} °C</p>
<p><strong>Weather:</strong> ${data.weather[0].description}</p>
</div>
`

}

function showError(message){

weatherDisplay.innerHTML = `<p class="error">${message}</p>`

}

function showLoading(){

weatherDisplay.innerHTML = `
<div class="spinner"></div>
<p>Loading weather data...</p>
`

}

searchBtn.addEventListener("click",()=>{

const city = cityInput.value.trim()

if(city === ""){
showError("Please enter a city name.")
return
}

getWeather(city)

cityInput.value = ""

})

cityInput.addEventListener("keypress",(event)=>{

if(event.key === "Enter"){

const city = cityInput.value.trim()

if(city === ""){
showError("Please enter a city name.")
return
}

getWeather(city)

cityInput.value = ""

}

})