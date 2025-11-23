import React, { useRef, useMemo, useCallback } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Notes from "./components/Notes";
import { useWeather } from "./hooks/useWeather";
import { mapWeatherToBg } from "./utils/weatherUtils";

export default function App() {
  const { data, forecast, loading, error, fetchByCity, fetchByCoords } = useWeather();
  const searchRef = useRef();

  // memoize background class based on weather main (demonstrates useMemo)
  const bgClass = useMemo(() => {
    const main = data?.onecall?.current?.weather?.[0]?.main || "";
    return mapWeatherToBg(main);
  }, [data]);

  const handleSearch = useCallback(async (city) => {
    await fetchByCity(city);
  }, [fetchByCity]);

  const handleLocate = useCallback(async (lat, lon) => {
    await fetchByCoords(lat, lon);
  }, [fetchByCoords]);

  return (
    <div className={`min-h-screen ${bgClass} transition-all duration-500`}>
      <div className="max-w-4xl mx-auto p-6">
        <Header />
        {/* <SearchBar ref={searchRef} onSearch={handleSearch} onLocate={handleLocate} />
        {error && <div className="mb-4 text-red-600">Error: {error}</div>}
        {loading && <div className="mb-4">Loading...</div>}
        <WeatherCard data={data} />
        <ForecastCard forecast={forecast} />
        <Notes /> */}
      </div>
    </div>
  );
}
