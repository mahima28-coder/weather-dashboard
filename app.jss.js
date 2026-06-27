const apiKey = "e20edcfa0f1fcc3f7638c5a3eb9f0286";

const cityElement = document.getElementById("city");
const tempElement = document.getElementById("temp");
const humidityElement = document.getElementById("humidity");
const windElement = document.getElementById("wind");
const conditionElement = document.getElementById("condition");
const iconElement = document.getElementById("icon");

function updateTime(){

const now = new Date();

document.getElementById("dateTime").innerHTML =
now.toLocaleDateString() +
" | " +
now.toLocaleTimeString();
}

setInterval(updateTime,1000);

updateTime();

async function getWeather(){

const city =
document.getElementById("cityInput").value;

if(city === ""){

alert("Enter city name");

return;
}

document.getElementById("loader").style.display =
"block";

try{

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
);

if(!response.ok){

throw new Error("City not found");

}

const data = await response.json();

cityElement.textContent =
data.name;

tempElement.textContent =
Math.round(data.main.temp) + "°C";

humidityElement.textContent =
data.main.humidity + "%";

windElement.textContent =
data.wind.speed + " km/h";

conditionElement.textContent =
data.weather[0].main;

iconElement.src =
`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

saveSearch(city);
getForecast(city);

}
catch(error){

alert(error.message);

}
finally{

document.getElementById("loader").style.display =
"none";

}
}

function saveSearch(city){

let searches =
JSON.parse(
localStorage.getItem("cities")
) || [];

if(!searches.includes(city)){

searches.push(city);

localStorage.setItem(
"cities",
JSON.stringify(searches)
);

}

displayHistory();
}

function displayHistory(){

const list =
document.getElementById("historyList");

list.innerHTML = "";

let searches =
JSON.parse(
localStorage.getItem("cities")
) || [];

searches.forEach(city=>{

const li =
document.createElement("li");

li.textContent = city;

list.appendChild(li);

});

}

displayHistory();
async function getForecast(city){

try{

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`
);

const data = await response.json();

showTomorrow(data);

showFiveDays(data);

}
catch(error){

console.log(error);

}

}

function showTomorrow(data){

const tomorrow = data.list[8];

document.getElementById(
"tomorrowTemp"
).textContent =
Math.round(tomorrow.main.temp) + "°C";

document.getElementById(
"tomorrowCondition"
).textContent =
tomorrow.weather[0].main;

}

function showFiveDays(data){

const container =
document.getElementById(
"forecastContainer"
);

container.innerHTML = "";

const dailyForecasts =
data.list.filter(item =>
item.dt_txt.includes("12:00:00")
);

dailyForecasts.forEach(day => {

const date =
new Date(day.dt_txt);

const dayName =
date.toLocaleDateString(
"en-US",
{weekday:"short"}
);

container.innerHTML +=
`
<div class="day-card">

<h4>${dayName}</h4>

<img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">

<p>${Math.round(day.main.temp)}°C</p>

<p>${day.weather[0].main}</p>

</div>
`;

});

}