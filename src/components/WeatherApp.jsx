import React, { useState } from "react";
import WeatherCard from "./WeatherCard";
import Loader from "./Loader";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export default function WeatherApp() {
  const [city, setCity] = useState("London");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function getWeather() {
    setLoading(true);
    try {
      let url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;
      let res = await fetch(url);
      let json = await res.json();
      setData(json);
    } catch (err) {
      alert("Error fetching weather");
    }
    setLoading(false);
  }

  return (
    <>
      <div className="search-box">
        <input
          value={city}
          onChange={e => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={getWeather}>Search</button>
      </div>

      {loading && <Loader />}
      {data && <WeatherCard data={data} />}
    </>
  );
}
