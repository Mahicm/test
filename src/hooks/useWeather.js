import { useState, useCallback, useDebugValue } from "react";

const API_KEY = process.env.REACT_APP_OPENWEATHER_API_KEY;
console.log("API Key:", API_KEY); // Debugging line to check if the API key is loaded
export function useWeather() {
  const [data, setData] = useState(null); // contains onecall data + meta
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useDebugValue(loading ? "loading" : "idle");

  const fetchOneCall = useCallback(async (lat, lon, meta = {}) => {
    setLoading(true);
    setError(null);
    try {
      // call the One Call API for daily forecasts
      const oneRes = await fetch(
        `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=minutely,hourly,alerts&units=metric&appid=${API_KEY}`
      );
      if (!oneRes.ok) throw new Error("Failed to fetch forecast");
      const oneJson = await oneRes.json();

      // get a readable city name (optional parallel call)
      const cityRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
      );
      let cityJson = null;
      if (cityRes.ok) cityJson = await cityRes.json();

      const combined = {
        onecall: oneJson,
        city: cityJson?.name ?? meta.city ?? null,
        sys: cityJson?.sys ?? meta.sys ?? null,
      };

      setData(combined);
      setForecast(oneJson.daily?.slice(0, 5) ?? []);
    } catch (err) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchByCoords = useCallback(
    async (lat, lon) => {
      return fetchOneCall(lat, lon);
    },
    [fetchOneCall]
  );

  const fetchByCity = useCallback(
    async (city) => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
            city
          )}&units=metric&appid=${API_KEY}`
        );
        if (!res.ok) throw new Error("City not found");
        const json = await res.json();
        const { coord } = json;
        await fetchOneCall(coord.lat, coord.lon, { city: json.name, sys: json.sys });
      } catch (err) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    },
    [fetchOneCall]
  );

  return { data, forecast, loading, error, fetchByCity, fetchByCoords };
}
