import { AppError } from "../utils/app-error.js";

function coordinate(value, field, min, max) {
  const number = Number(value);
  if (!Number.isFinite(number) || number < min || number > max) {
    throw new AppError(400, `${field} must be between ${min} and ${max}`);
  }
  return number;
}

export async function getCurrentWeather(query = {}) {
  const apiKey = process.env.WEATHER_API_KEY;
  if (!apiKey) {
    throw new AppError(503, "Weather service is not configured");
  }

  const params = new URLSearchParams({ appid: apiKey, units: "metric" });
  if (query.city) {
    const city = typeof query.city === "string" ? query.city.trim() : "";
    if (!city || city.length > 100) {
      throw new AppError(400, "City must be between 1 and 100 characters");
    }
    params.set("q", city);
  } else if (query.lat !== undefined && query.lon !== undefined) {
    params.set("lat", coordinate(query.lat, "Latitude", -90, 90).toString());
    params.set("lon", coordinate(query.lon, "Longitude", -180, 180).toString());
  } else {
    throw new AppError(400, "Provide a city or both latitude and longitude");
  }

  let response;
  try {
    response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?${params.toString()}`,
      { signal: AbortSignal.timeout(8000) },
    );
  } catch (error) {
    if (error.name === "TimeoutError" || error.name === "AbortError") {
      throw new AppError(504, "Weather provider timed out");
    }
    throw new AppError(502, "Weather provider is unavailable");
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new AppError(404, "No weather data found for that location");
    }
    if (response.status === 401) {
      throw new AppError(503, "Weather service credentials are invalid");
    }
    throw new AppError(502, "Weather provider returned an error");
  }

  const weather = await response.json();
  return {
    city: weather.name,
    country: weather.sys?.country || "",
    temperature: weather.main?.temp,
    feelsLike: weather.main?.feels_like,
    humidity: weather.main?.humidity,
    pressure: weather.main?.pressure,
    windSpeed: weather.wind?.speed,
    description: weather.weather?.[0]?.description || "",
    iconUrl: weather.weather?.[0]?.icon
      ? `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`
      : null,
    observedAt: weather.dt ? new Date(weather.dt * 1000).toISOString() : null,
  };
}
