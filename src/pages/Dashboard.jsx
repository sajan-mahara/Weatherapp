
import { useState } from "react";
import { cities } from "../data/cities";
import WeatherPanel from "../components/WeatherPanel";
import { MapPin } from "lucide-react";

export default function Dashboard() {
  const [selectedCity, setSelectedCity] = useState("Kathmandu");

  const [unit, setUnit] = useState(
    () => localStorage.getItem("weatherUnit") || "celsius"
  );

  const city = cities.find(
    (item) => item.name === selectedCity
  );

  function changeUnit(value) {
    setUnit(value);
    localStorage.setItem("weatherUnit", value);
  }

  return (
    <main className="page-container">
      <section className="dashboard-heading">
        <div>
          <span className="eyebrow">EXPLORE NEPAL'S WEATHER</span>
          <h1>Weather Dashboard</h1>
          <p>Stay updated with weather conditions across Nepal.</p>
        </div>

        <div className="dashboard-controls">
          <div className="city-selector">
            <MapPin size={18} />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              aria-label="Select city"
            >
              {cities.map((item) => (
                <option key={item.name} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div className="unit-selector">
            <button
              className={unit === "celsius" ? "active" : ""}
              onClick={() => changeUnit("celsius")}
            >
              °C
            </button>

            <button
              className={unit === "fahrenheit" ? "active" : ""}
              onClick={() => changeUnit("fahrenheit")}
            >
              °F
            </button>
          </div>
        </div>
      </section>

      <WeatherPanel city={city} unit={unit} />
    </main>
  );
}
