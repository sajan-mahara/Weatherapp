
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Sun, Cloud, CloudRain, CloudSun,
  Wind, Droplets, Thermometer, Eye,
  RefreshCw
} from "lucide-react";
import Forecast from "./Forecast";

function getWeather(code) {
  if (code === 0) return "Clear Sky";
  if (code === 1) return "Mainly Clear";
  if (code === 2) return "Partly Cloudy";
  if (code === 3) return "Overcast";
  if (code >= 45 && code <= 48) return "Foggy";
  if (code >= 51 && code <= 67) return "Drizzle / Rain";
  if (code >= 71 && code <= 77) return "Snowfall";
  if (code >= 80 && code <= 82) return "Rain Showers";
  if (code >= 95) return "Thunderstorm";
  return "Variable Conditions";
}

function getWeatherIcon(code) {
  if (code === 0) return Sun;
  if (code >= 51 && code <= 82) return CloudRain;
  if (code >= 1 && code <= 3) return CloudSun;
  return Cloud;
}

export default function WeatherPanel({ city, unit }) {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");

      try {
        const response = await axios.get(
          "https://api.open-meteo.com/v1/forecast",
          {
            params: {
              latitude: city.latitude,
              longitude: city.longitude,
              current: [
                "temperature_2m",
                "relative_humidity_2m",
                "apparent_temperature",
                "weather_code",
                "wind_speed_10m"
              ].join(","),
              daily: [
                "weather_code",
                "temperature_2m_max",
                "temperature_2m_min"
              ].join(","),
              forecast_days: 5,
              timezone: "auto"
            },
            signal: controller.signal
          }
        );

        setWeather(response.data.current);
        setForecast(response.data.daily);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            "Unable to load weather information. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();

    return () => controller.abort();
  }, [city.latitude, city.longitude]);

  const convert = (value) =>
    unit === "fahrenheit"
      ? (value * 9) / 5 + 32
      : value;

  const temperatureSymbol = unit === "fahrenheit" ? "°F" : "°C";

  if (loading) {
    return (
      <div className="status-message">
        <RefreshCw className="spin" size={30} />
        <p>Gathering weather information...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-message error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  const Icon = getWeatherIcon(weather.weather_code);

  const details = [
    {
      label: "Feels Like",
      value: `${Math.round(convert(weather.apparent_temperature))}${temperatureSymbol}`,
      icon: Thermometer
    },
    {
      label: "Humidity",
      value: `${weather.relative_humidity_2m}%`,
      icon: Droplets
    },
    {
      label: "Wind Speed",
      value: `${weather.wind_speed_10m} km/h`,
      icon: Wind
    },
    {
      label: "Condition",
      value: getWeather(weather.weather_code),
      icon: Eye
    }
  ];

  return (
    <>
      <section className="weather-hero">
        <div className="weather-location">
          <span className="live-dot"></span>
          LIVE WEATHER
          <span className="weather-city">{city.name}</span>
          <small>{city.district}, Nepal</small>
        </div>

        <div className="main-weather">
          <div className="main-temperature">
            <h1>
              {Math.round(convert(weather.temperature_2m))}
              <span>{temperatureSymbol}</span>
            </h1>
            <p>{getWeather(weather.weather_code)}</p>
          </div>

          <Icon className="main-weather-icon" size={105} />
        </div>

        <div className="weather-footer">
          <span>Current outdoor conditions</span>
          <span>Local time: {new Date().toLocaleTimeString()}</span>
        </div>
      </section>

      <section className="details-grid">
        {details.map((item) => {
          const DetailIcon = item.icon;

          return (
            <div className="detail-card" key={item.label}>
              <div className="detail-icon">
                <DetailIcon size={23} />
              </div>
              <p>{item.label}</p>
              <h3>{item.value}</h3>
            </div>
          );
        })}
      </section>

      <Forecast data={forecast} unit={unit} />
    </>
  );
}