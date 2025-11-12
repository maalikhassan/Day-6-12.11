function search(){
    let country = document.getElementById("searchTxt").value;
    
    fetch("https://restcountries.com/v3.1/name/"+country)
        .then(res => res.json())
        .then(data => {
            document.getElementById("countryName").innerText = data[0].name.common
            document.getElementById("countryFlag").innerHTML = `<img src="${data[0].flags.png}" width=250>`
            document.getElementById("officialName").innerText = data[0].name.official
            document.getElementById("nativeofficialName").innerText = JSON.stringify(data[0].name.nativeName)
            document.getElementById("topleveldomain").innerText = JSON.stringify(data[0].tld)
            document.getElementById("currencyName").innerText = JSON.stringify(data[0].currencies)
            document.getElementById("phonecodeprefix").innerText = JSON.stringify(data[0].idd)
            document.getElementById("capital").innerText = JSON.stringify(data[0].capital)
            document.getElementById("language").innerText = JSON.stringify(data[0].languages)
            document.getElementById("borderingCountries").innerText = JSON.stringify(data[0].borders)
            document.getElementById("areaInSqmeters").innerText = JSON.stringify(data[0].area)
            document.getElementById("openStreetMaps").innerText = JSON.stringify(data[0].maps.openStreetMaps)
            document.getElementById("population").innerText = JSON.stringify(data[0].population)
            document.getElementById("continents").innerText = JSON.stringify(data[0].continents)
            document.getElementById("flagdesigndescription").innerText = JSON.stringify(data[0].flags.alt)
        })
}