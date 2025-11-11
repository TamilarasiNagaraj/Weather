import React from "react";

function CityWeather({ city, temperature, condition, humidity, children }) {
  const style = {
    padding: 16,
    borderRadius: 8,
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    backgroundColor: temperature > 30 ? "rgba(255,99,71,0.12)" : "rgba(135,206,250,0.12)"
  };

  return (
    <div style={style}>
      {children ? (
        <div>
          {children}
          <div style={{ marginTop: 8 }}>
            <h3>{city}</h3>
            <p>Temperature: {temperature}°C</p>
            <p>Condition: {condition}</p>
            <p>Humidity: {humidity}%</p>
          </div>
        </div>
      ) : (
        <div>
          <h3>{city}</h3>
          <p><strong>{temperature}°C</strong></p>
          <p>Condition: {condition}</p>
          <p>Humidity: {humidity}%</p>
        </div>
      )}
    </div>
  );
}

export default CityWeather;
