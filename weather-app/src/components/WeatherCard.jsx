
function WeatherCard({ weather, cityName }) {
  if (!weather) {
    return null;
  }

  const current = weather.current;

  const getWeatherCondition = (code) => {
    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 48) return "Foggy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    if (code <= 82) return "Rain Showers";
    if (code <= 86) return "Snow Showers";
    if (code <= 99) return "Thunderstorm";

    return "Unknown";
  };

  return (
    <div className="weather-card">
      <h2>{cityName}</h2>

      <h1>
        {current.temperature_2m}°C
      </h1>

      <h3>
        {getWeatherCondition(current.weather_code)}
      </h3>

      <div className="weather-details">
        <p>
          Feels Like: {current.apparent_temperature}°C
        </p>

        <p>
          Humidity: {current.relative_humidity_2m}%
        </p>

        <p>
          Wind Speed: {current.wind_speed_10m} km/h
        </p>
      </div>
    </div>
  );
}

export default WeatherCard;
