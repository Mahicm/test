import React from "react";

function DayCard({ day }) {
  const date = new Date(day.dt * 1000);
  const weekday = date.toLocaleDateString(undefined, { weekday: "short" });
  const icon = day.weather?.[0]?.icon;
  return (
    <div className="p-3 rounded-xl bg-white/80 dark:bg-slate-800/70 text-center">
      <div className="text-sm">{weekday}</div>
      {icon && (
        <img
          src={`https://openweathermap.org/img/wn/${icon}.png`}
          alt={day.weather?.[0]?.description}
          className="mx-auto"
        />
      )}
      <div className="text-sm">{Math.round(day.temp.min)}° / {Math.round(day.temp.max)}°</div>
    </div>
  );
}

export default function ForecastCard({ forecast = [] }) {
  if (!forecast.length) return null;
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
      {forecast.map((d) => <DayCard key={d.dt} day={d} />)}
    </div>
  );
}
