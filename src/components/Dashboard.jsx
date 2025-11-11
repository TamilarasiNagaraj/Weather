import React from "react";
import CityWeather from "./CityWeather";

function Dashboard({ weatherData }) {
  return (
    <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}>
      {weatherData.map((entry) => (
        <CityWeather
          key={entry.city}
          city={entry.city}
          temperature={entry.temperature}
          condition={entry.condition}
          humidity={entry.humidity}
        />
      ))}
    </div>
  );
}

export default Dashboard;
