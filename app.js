const apiKey = "79e07dbc89a74020ad690344251211";
let currentCapital = "";

function search(){
    let country = document.getElementById("searchTxt").value;
    
    if(!country.trim()) {
        Swal.fire({
            icon: 'warning',
            title: 'Empty Search',
            text: 'Please enter a country name'
        });
        return;
    }
    
    fetch("https://restcountries.com/v3.1/name/"+country)
        .then(res => res.json())
        .then(data => {
            currentCapital = data[0].capital[0];
            
            document.getElementById("countryName").innerText = data[0].name.common
            document.getElementById("countryFlag").innerHTML = `<img src="${data[0].flags.png}" width=250>`
            document.getElementById("officialName").innerText = data[0].name.official
            document.getElementById("nativeofficialName").innerText = Object.values(data[0].name.nativeName).map(n => n.official).join(", ")
            document.getElementById("topleveldomain").innerText = data[0].tld.join(", ")
            document.getElementById("currencyName").innerText = Object.values(data[0].currencies).map(c => c.name + " (" + c.symbol + ")").join(", ")
            document.getElementById("phonecodeprefix").innerText = data[0].idd.root + (data[0].idd.suffixes ? data[0].idd.suffixes[0] : "")
            document.getElementById("capital").innerText = data[0].capital.join(", ")
            document.getElementById("language").innerText = Object.values(data[0].languages).join(", ")
            document.getElementById("borderingCountries").innerText = data[0].borders ? data[0].borders.join(", ") : "None"
            document.getElementById("areaInSqmeters").innerText = data[0].area.toLocaleString()
            document.getElementById("openStreetMaps").innerHTML = `<a href="${data[0].maps.openStreetMaps}" target="_blank" class="map-link">View on Map</a>`
            document.getElementById("population").innerText = data[0].population.toLocaleString()
            document.getElementById("continents").innerText = data[0].continents.join(", ")
            document.getElementById("flagdesigndescription").innerText = data[0].flags.alt
            showMapEmbed(data[0]);
            
            fetchWeatherData(currentCapital);
        })
        .catch(err => {
            Swal.fire({
                icon: 'error',
                title: 'Country Not Found',
                text: 'Sorry, we could not find "' + country + '". Please check the spelling and try again.'
            });
        })
}

function showMapEmbed(countryData) {
    let mapContainer = document.getElementById("mapContainer");
    let lat = countryData.latlng[0];
    let lng = countryData.latlng[1];
    
    mapContainer.innerHTML = `
        <iframe src="https://maps.google.com/maps?q=${lat},${lng}&z=4&output=embed" 
                width="100%" height="400" style="border:0; border-radius: 8px;" 
                allowfullscreen="" loading="lazy"></iframe>
    `;
    mapContainer.style.display = "block";
}

function fetchWeatherData(location) {
    fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${location}&days=7&aqi=no`)
        .then(res => res.json())
        .then(data => {
            let current = data.current;
            let forecastDays = data.forecast.forecastday;
            let weatherCard = document.getElementById("weatherCard");
            
            let forecastHTML = "<div class='forecast-grid'>";
            forecastDays.forEach(day => {
                let date = day.date;
                let icon = day.day.condition.icon;
                let maxTemp = day.day.maxtemp_c;
                let minTemp = day.day.mintemp_c;
                let condition = day.day.condition.text;
                
                forecastHTML += `
                    <div class="forecast-card">
                        <p class="forecast-date">${date}</p>
                        <img src="${icon}" alt="Weather" class="forecast-icon">
                        <p class="forecast-temp">${maxTemp}° / ${minTemp}°</p>
                        <p class="forecast-condition">${condition}</p>
                    </div>
                `;
            });
            forecastHTML += "</div>";
            
            weatherCard.innerHTML = `
                <div class="weather-content">
                    <img src="${current.condition.icon}" alt="Weather icon" class="weather-icon">
                    <div class="weather-details">
                        <h3>${data.location.name}, ${data.location.country}</h3>
                        <p class="weather-temp">${current.temp_c}°C</p>
                        <p class="weather-condition">${current.condition.text}</p>
                        <p class="weather-extra">Humidity: ${current.humidity}%</p>
                        <p class="weather-extra">Wind: ${current.wind_kph} km/h</p>
                    </div>
                </div>
                <div class="weather-title">7-Day Forecast</div>
                ${forecastHTML}
            `;
            weatherCard.style.display = "block";
        })
        .catch(err => {
            console.log("Weather data unavailable for this location");
        })
}

function toggleWeather() {
    if(currentCapital) {
        fetchWeatherData(currentCapital);
    }
}

function initializeWeatherLocation() {
    if(navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            const { latitude, longitude } = position.coords;
            fetchWeatherData(latitude + "," + longitude);
        }, () => {
            console.log("Geolocation permission denied or unavailable");
        });
    }
}

initializeWeatherLocation();


