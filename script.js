async function getWeather() {
  const apiKey = "c72e184413ba52642c4da94ac870dd14"; 
  const city = document.getElementById("cityInput").value;

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather
?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found");
    }

    const data = await response.json();

    // Update UI
    document.querySelector(".city").innerText = data.name;
    document.querySelector(".temp").innerText = data.main.temp + "°C";
    document.querySelector(".desc").innerText = data.weather[0].description;
    document.querySelector(".humidity").innerText = data.main.humidity + "%";
    document.querySelector(".wind").innerText = data.wind.speed + " km/h";

    // Weather Icon
    const iconCode = data.weather[0].icon;
    document.querySelector(".icon").src =
      `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    document.getElementById("weatherResult").classList.remove("hidden");
    document.getElementById("errorMessage").classList.add("hidden");

  } catch (error) {
    document.getElementById("errorMessage").innerText = "City not found!";
    document.getElementById("errorMessage").classList.remove("hidden");
    document.getElementById("weatherResult").classList.add("hidden");
  }
}
