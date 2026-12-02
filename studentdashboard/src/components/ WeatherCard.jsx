import { Droplets, Wind, CloudSun } from "lucide-react";

function WeatherCard({ weather }) {
  if (!weather) {
    return (
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <p className="text-slate-500">Weather information unavailable.</p>
      </div>
    );
  }

  const icon = weather.weather?.[0]?.icon;

  return (
    <div className="rounded-xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-slate-700">
            {weather.name}, {weather.sys?.country}
          </p>
          <p className="mt-1 text-sm capitalize text-slate-500">
            {weather.weather?.[0]?.description}
          </p>
        </div>

        {icon ? (
          <img
            src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
            alt="Weather"
            className="h-16 w-16"
          />
        ) : (
          <CloudSun size={40} />
        )}
      </div>

      <h2 className="mt-2 text-4xl font-bold text-slate-900">
        {Math.round(weather.main.temp)}°C
      </h2>

      <div className="mt-5 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2">
          <Droplets className="text-blue-500" />
          <div>
            <p className="text-xs text-slate-500">Humidity</p>
            <p className="font-semibold">{weather.main.humidity}%</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Wind className="text-blue-500" />
          <div>
            <p className="text-xs text-slate-500">Wind speed</p>
            <p className="font-semibold">{weather.wind.speed} m/s</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;