import { useEffect, useState } from "react";
import axios from "axios";

const OPENWEATHER_KEY = import.meta.env.VITE_OPENWEATHER_KEY;

const Weather = ({ country }) => {
  const [weather, setWeather] = useState(null);
  useEffect(() => {
    const [lat, lon] = country.capitalInfo.latlng;
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_KEY}&units=imperial`,
      )
      .then((response) => setWeather(response.data));
  }, []);

  if (!weather) return null;

  return (
    <div>
      <h1>Weather in {country.capital}</h1>
      <p>Temperature {weather.main.temp} &deg;F</p>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
      />
      <p>Wind {weather.wind.speed} mph</p>
    </div>
  );
};

export default Weather;
