import React from "react";

export default function WeatherCard({ data }) {
  if (!data?.onecall) return null;
  const cur = data.onecall.current;
  const icon = cur.weather?.[0]?.icon;
  const desc = cur.weather?.[0]?.description;
  const city = data.city ?? "Unknown location";

  return (
    <div className="p-6 rounded-2xl shadow-md bg-white/80 dark:bg-slate-800/70 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">{city}</h2>
          <p className="text-sm opacity-80">{desc}</p>
        </div>
        <div className="flex items-center gap-4">
          {icon && (
            <img
              src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
              alt={desc}
              className="w-20 h-20"
            />
          )}
          <div className="text-right">
            <div className="text-4xl font-bold">{Math.round(cur.temp)}°C</div>
            <div className="text-sm opacity-80">Feels like {Math.round(cur.feels_like)}°C</div>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-sm opacity-80">
        <div>Humidity: {cur.humidity}%</div>
        <div>Wind: {cur.wind_speed} m/s</div>
        <div>Pressure: {cur.pressure} hPa</div>
      </div>
    </div>
  );
}
