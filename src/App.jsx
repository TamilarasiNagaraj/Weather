import React from "react";
import Dashboard from "./components/Dashboard";

function App() {
  const weatherData = [
    { city: "Chennai", temperature: 34, condition: "Sunny", humidity: 55 },
    { city: "Bengaluru", temperature: 28, condition: "Cloudy", humidity: 68 },
    { city: "Coimbatore", temperature: 31, condition: "Partly Cloudy", humidity: 60 },
    { city: "Hyderabad", temperature: 26, condition: "Rainy", humidity: 80 }
  ];

  return (
    <div style={{ fontFamily: "system-ui, Arial, sans-serif", padding: 20 }}>
      <h1 style={{ textAlign: "center" }}>Weather Report Dashboard</h1>
      <Dashboard weatherData={weatherData} />
    </div>
  );
}

export default App;
