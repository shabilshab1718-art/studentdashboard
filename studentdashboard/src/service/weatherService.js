
import axios from "axios";

const weatherApi = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

export const getWeatherByCity = async (city) => {
  const response = await weatherApi.get("/weather", {
    params: {
      q: city,
      appid: import.meta.env.VITE_WEATHER_API_KEY,
      units: "metric",
    },
  });

  return response.data;
};
