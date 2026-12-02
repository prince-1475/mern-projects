const BASE_URL = "https://api.open-meteo.com/v1/forecast";

const GEOCODING_URL = "https://geocoding-api.open-meteo.com/v1/search";

// GET city coordinates

export const getCityCoordinates = async (city) => {
    const response = await fetch(`${GEOCODING_URL}?name=${encodeURIComponent(city)}&count=1`);
  
    if (!response.ok) {
        throw new Error("Failed to find city coordinates");
    }
  
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found");
    }

    return data.results[0];
    


};

// Get weather using latitude and longitude

export const getWeather = async (latitude, longitude) => {
   const response = await fetch(
  `${BASE_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`
);
    
    if (!response.ok) {
        throw new Error("Failed to fetch weather data");
    }

    const data = await response.json();
    return data;
};
 

