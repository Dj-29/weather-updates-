let weather = null;
const funzies = async () => {
  try {
    const res = await fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=is_day,apparent_temperature,temperature_2m,wind_speed_10m,relative_humidity_2m,wind_direction_10m,rain,cloud_cover,surface_pressure,precipitation&timezone=Europe%2FLondon"
    );
    if (res.ok) {
      weather = await res.json();
      console.log("results:", weather);
      display(weather);
    } else {
      throw new Error("http:", res.status);
    }
  } catch (e) {
    console.error(e);
  }
};

funzies();
console.log("from global:", weather);
const display = (w) => {
  document.getElementById("temperature").innerHTML =
    w.current.apparent_temperature + " " + w.current_units.apparent_temperature;

  document.getElementById("windspeed").innerHTML =
    w.current.wind_speed_10m + " " + w.current_units.wind_speed_10m;

  const date = w.current.time.split("T");
  document.getElementById("currentdate").innerHTML = date[0];

  // const time = w.current.time.split("T");
  // document.getElementById("currenttime").innerHTML = time[1];

  document.getElementById("humidity").innerHTML =
    w.current.relative_humidity_2m + w.current_units.relative_humidity_2m;

  document.getElementById("precipitation").innerHTML =
    w.current.precipitation + " " + w.current_units.precipitation;

  document.getElementById("pressure").innerHTML =
    w.current.surface_pressure + " " + w.current_units.surface_pressure;

  document.getElementById("wind-direction").innerHTML =
    w.current.wind_direction_10m + w.current_units.wind_direction_10m;
  document.getElementById(
    "wind-flech"
  ).style.transform = `rotate(${w.current.wind_direction_10m}deg)`;
};

const updateTime = () => {
  const now = new Date();
  const timeString = now.toLocaleTimeString("en-GB", {
    hour12: false,
    timeZone: "Europe/London",
  });
  document.getElementById("currenttime").innerHTML = `GMT +1 | ${timeString}`;
};

updateTime();
setInterval(updateTime, 1000);
