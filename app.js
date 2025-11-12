function search(){
    console.log("working...")

    let country = document.getElementById("searchTxt").value;
    //fetch sends a req for the link we give and then returns a response, then we tell tp make that response a json
    fetch("https://restcountries.com/v3.1/name/"+country).then(res => res.json())

    .then(data => {
        document.getElementById("countryName").innerText = data[0].name.common
        document.getElementById("countryFlag").innerHTML=`<img src="${data[0].flags.png}" width=250>`
        document.getElementById("officialName").innerText=data[0].name.official
        document.getElementById("nativeofficialName").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("topleveldomain").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
        document.getElementById("nativeNameofficialnativelang").innerText=JSON.stringify(data[0].name.nativeName)
    })
}