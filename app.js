function WeatherApp(){

this.apiKey = "YOUR_API_KEY"

this.cityInput = document.getElementById("cityInput")
this.searchBtn = document.getElementById("searchBtn")

this.weatherContainer = document.getElementById("weatherContainer")
this.forecastContainer = document.getElementById("forecastContainer")

}

WeatherApp.prototype.init = function(){

this.searchBtn.addEventListener("click", this.handleSearch.bind(this))

}

WeatherApp.prototype.handleSearch = function(){

let city = this.cityInput.value.trim()

if(city === ""){
alert("Enter city name")
return
}

this.getWeather(city)

}

WeatherApp.prototype.getWeather = async function(city){

try{

let weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${this.apiKey}&units=metric`

let forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${this.apiKey}&units=metric`

let [weatherRes, forecastRes] = await Promise.all([
fetch(weatherURL),
fetch(forecastURL)
])

let weatherData = await weatherRes.json()
let forecastData = await forecastRes.json()

this.displayWeather(weatherData)

let processedData = this.processForecastData(forecastData.list)

this.displayForecast(processedData)

}
catch(error){

this.showError()

}

}

WeatherApp.prototype.displayWeather = function(data){

this.weatherContainer.innerHTML = `
<h2>${data.name}</h2>
<img src="https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png">
<p>Temperature: ${data.main.temp}°C</p>
<p>${data.weather[0].description}</p>
`

}

WeatherApp.prototype.processForecastData = function(list){

let daily = []

for(let i=0;i<list.length;i++){

if(list[i].dt_txt.includes("12:00:00")){
daily.push(list[i])
}

}

return daily.slice(0,5)

}

WeatherApp.prototype.displayForecast = function(data){

this.forecastContainer.innerHTML = ""

data.forEach(item => {

let date = new Date(item.dt_txt)

let day = date.toLocaleDateString("en-US",{weekday:"short"})

this.forecastContainer.innerHTML += `

<div class="forecast-card">

<h4>${day}</h4>

<img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">

<p>${item.main.temp}°C</p>

<p>${item.weather[0].description}</p>

</div>

`

})

}

WeatherApp.prototype.showError = function(){

this.weatherContainer.innerHTML = "City not found"

}

let app = new WeatherApp()

app.init()