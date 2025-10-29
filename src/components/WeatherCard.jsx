import React from "react";

export default function WeatherCard({ data }) {
  return (
    <div className="weather-card">
      <h2>{data.location.name}, {data.location.country}</h2>
      <img src={data.current.condition.icon} alt="weather-icon" />
      <h3>{Math.round(data.current.temp_c)}°C</h3>
      <p>{data.current.condition.text}</p>
      <p>Humidity: {data.current.humidity}%</p>
      <p>Wind: {data.current.wind_kph} kph</p>
    </div>
  );
}
