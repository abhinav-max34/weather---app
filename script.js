function getWeather() {
    let city = document.getElementById("city").value;

    let apiKey = "fdb8124c26cdbfb5df776b72294d945d";

    let link =
    "https://api.openweathermap.org/data/2.5/weather?q="
    + city + "&appid=" + apiKey + "&units=metric";

    fetch(link)
    .then(response => response.json())
    .then(data => {
        document.getElementById("result").innerHTML =
        "Temperature: " + data.main.temp + "C<br>" +
        "Weather: " + data.weather[0].main;
    })
    .catch(() => {
        document.getElementById("result").innerHTML =
        "City not found";
    });
}

