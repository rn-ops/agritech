import { useState } from "react";
import api from "../api.js";

function errorMessage(error) {
  return error.response?.data?.error?.message || "Unable to load weather right now.";
}

export default function WeatherPanel() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function search(query) {
    setError("");
    setLoading(true);
    try {
      const { data } = await api.get("/weather/current", { params: query });
      setWeather(data.data.weather);
    } catch (requestError) {
      setWeather(null);
      setError(errorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }

  function submit(event) {
    event.preventDefault();
    if (city.trim()) search({ city: city.trim() });
  }

  function useMyLocation() {
    setError("");
    if (!navigator.geolocation) {
      setError("Location access is not available in this browser. Search for a city instead.");
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => search({ lat: coords.latitude, lon: coords.longitude }),
      () => {
        setLoading(false);
        setError("Location permission was not granted. Search for a city instead.");
      },
      { timeout: 10000, maximumAge: 300000 },
    );
  }

  return (
    <section>
      <p className="eyebrow mb-1">Local conditions</p>
      <h2 className="h4">Weather</h2>
      <p className="text-secondary">
        Current conditions from OpenWeatherMap. Your location is only used after you choose the
        location button.
      </p>
      <form className="weather-search d-flex flex-wrap gap-2 mb-4" onSubmit={submit}>
        <label className="visually-hidden" htmlFor="weatherCity">City</label>
        <input
          autoComplete="address-level2"
          className="form-control"
          id="weatherCity"
          maxLength="100"
          onChange={(event) => setCity(event.target.value)}
          placeholder="Search a city"
          value={city}
        />
        <button className="btn btn-success" disabled={loading || !city.trim()} type="submit">
          Search
        </button>
        <button
          className="btn btn-outline-success"
          disabled={loading}
          onClick={useMyLocation}
          type="button"
        >
          Use my location
        </button>
      </form>
      {error && <div className="alert alert-warning" role="alert">{error}</div>}
      {loading && <p className="text-secondary">Loading weather…</p>}
      {weather && (
        <article className="panel-card weather-card p-4 p-md-5">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <p className="eyebrow mb-1">Current weather</p>
              <h3 className="h3">{weather.city}{weather.country ? `, ${weather.country}` : ""}</h3>
            </div>
            {weather.iconUrl && <img alt={weather.description} height="80" src={weather.iconUrl} width="80" />}
          </div>
          <div className="display-4 fw-semibold">{Math.round(weather.temperature)}°C</div>
          <p className="text-capitalize text-secondary">{weather.description}</p>
          <div className="row g-3 mt-2">
            <WeatherMetric label="Feels like" value={`${Math.round(weather.feelsLike)}°C`} />
            <WeatherMetric label="Humidity" value={`${weather.humidity}%`} />
            <WeatherMetric label="Wind" value={`${weather.windSpeed} m/s`} />
            <WeatherMetric label="Pressure" value={`${weather.pressure} hPa`} />
          </div>
          {weather.observedAt && (
            <p className="small text-secondary mb-0 mt-4">
              Observed {new Date(weather.observedAt).toLocaleTimeString()}
            </p>
          )}
        </article>
      )}
    </section>
  );
}

function WeatherMetric({ label, value }) {
  return (
    <div className="col-6 col-md-3">
      <div className="weather-metric">
        <div className="small text-secondary">{label}</div>
        <div className="fw-semibold">{value}</div>
      </div>
    </div>
  );
}
