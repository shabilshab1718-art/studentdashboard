import { useState } from "react";
import { Search, MapPin } from "lucide-react";
import { getWeatherByCity } from "../service/weatherService";
import WeatherCard from "../components/ WeatherCard";
import Loader from "../components/Loader";

function Weather() {
  const [city, setCity] = useState("Kozhikode");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchWeather = async (e) => {
    e.preventDefault();

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const data = await getWeatherByCity(city.trim());
      setWeather(data);
    } catch {
      setError("City not found or weather API request failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Weather Page</h1>
      <p className="mt-1 text-sm text-slate-500">
        Search for any city to get live weather updates.
      </p>

      <form
        onSubmit={searchWeather}
        className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row"
      >
        <div className="flex flex-1 items-center gap-2 rounded-lg border bg-white px-4">
          <MapPin size={19} className="text-blue-500" />
          <input
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Enter city name"
            className="w-full py-3 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          <Search size={18} /> Search
        </button>
      </form>

      {error && (
        <p className="mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading && <Loader />}

      {weather && !loading && (
        <div className="mt-7 max-w-xl">
          <WeatherCard weather={weather} />

          <div className="mt-5 grid grid-cols-2 gap-4">
            <WeatherInfo
              label="Minimum Temperature"
              value={`${Math.round(weather.main.temp_min)}°C`}
            />
            <WeatherInfo
              label="Maximum Temperature"
              value={`${Math.round(weather.main.temp_max)}°C`}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function WeatherInfo({ label, value }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
    </div>
  );
}

export default Weather;