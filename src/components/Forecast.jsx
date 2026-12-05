
import { Cloud, CloudRain, Sun, CloudSun } from "lucide-react";

function getIcon(code) {
  if (code === 0) return Sun;
  if (code >= 51 && code <= 67) return CloudRain;
  if (code >= 80 && code <= 82) return CloudRain;
  if (code >= 1 && code <= 3) return CloudSun;
  return Cloud;
}

function getDay(date) {
  return new Date(date + "T12:00:00").toLocaleDateString(
    "en-US",
    { weekday: "short" }
  );
}

export default function Forecast({ data, unit }) {
  if (!data) return null;

  return (
    <section className="forecast-section">
      <div className="section-heading">
        <div>
          <h2>5-Day Forecast</h2>
          <p>Weather outlook for the coming days</p>
        </div>
      </div>

      <div className="forecast-grid">
        {data.time.map((day, index) => {
          const Icon = getIcon(data.weather_code[index]);

          const max = data.temperature_2m_max[index];
          const min = data.temperature_2m_min[index];

          const convert = (value) =>
            unit === "fahrenheit"
              ? (value * 9) / 5 + 32
              : value;

          return (
            <div className="forecast-card" key={day}>
              <span className="forecast-day">
                {index === 0 ? "Today" : getDay(day)}
              </span>

              <Icon size={31} className="forecast-icon" />

              <div className="forecast-temperatures">
                <strong>{Math.round(convert(max))}°</strong>
                <span>{Math.round(convert(min))}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
