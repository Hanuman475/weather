document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector("input");
  const searchBtn = document.getElementById("searchBtn");
  const main = document.querySelector("#main");
  const loading = document.getElementById("loading");
  const errorDiv = document.getElementById("error");

  const mockWeather = (city) => {
    const data = {
      Delhi: { temp: 28, desc: "haze", humidity: 60, country: "IN" },
      Mumbai: { temp: 30, desc: "broken clouds", humidity: 75, country: "IN" },
      Pune: { temp: 26, desc: "clear sky", humidity: 55, country: "IN" },
      Nagpur: { temp: 32, desc: "hot", humidity: 40, country: "IN" },
      default: { temp: 27, desc: "sunny", humidity: 50, country: "IN" }
    };
    return data[city] || data.default;
  };

  const display = (data, city) => {
    const desc = data.desc.charAt(0).toUpperCase() + data.desc.slice(1);
    const cityName = city || "Delhi";

    main.innerHTML = `
      <div class="weather-card">
        <h1>${cityName}, ${data.country}</h1>
        <h2>${data.temp}°C</h2>
        <div class="weather-info">
          <div>${desc}</div>
          <div>Humidity: ${data.humidity}%</div>
        </div>
        <iframe src="https://maps.google.com/maps?q=${cityName},India&hl=en&t=&z=14&ie=UTF8&iwloc=B&output=embed"></iframe>
      </div>
    `;
  };

  const getData = () => {
    const city = input.value.trim() || "Delhi"; // ✅ Default India city

    loading.style.display = "block";
    errorDiv.style.display = "none";
    main.innerHTML = "";

    setTimeout(() => {
      loading.style.display = "none";
      const data = mockWeather(city);
      display(data, city);
    }, 1000);
  };

  searchBtn.addEventListener("click", getData);

  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") getData();
  });

  // Load default India city
  getData();
});