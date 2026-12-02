
import { useState } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

import {
  getCityCoordinates,
  getWeather,
} from "./components/services/weatherApi";

function App() {
  // Store weather data
  const [weather, setWeather] = useState(null);

  // Store city name
  const [cityName, setCityName] = useState("");

  // Store loading status
  const [loading, setLoading] = useState(false);

  // Store error message
  const [error, setError] = useState("");

  // Search weather function
  const handleSearch = async (city) => {
    try {
      setLoading(true);
      setError("");
      setWeather(null);

      // Get city coordinates
      const location = await getCityCoordinates(city);

      // Get weather data
      const weatherData = await getWeather(
        location.latitude,
        location.longitude
      );

      // Update weather
      setWeather(weatherData);

      // Update city name
      setCityName(
        `${location.name}, ${location.country}`
      );

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Weather App</h1>

      <p>Check the weather of any city</p>

      <SearchBar onSearch={handleSearch} />

      {loading && <p>Loading weather...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && weather && (
        <WeatherCard
          weather={weather}
          cityName={cityName}
        />
      )}
    </div>
  );
}

export default App;
