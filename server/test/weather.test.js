import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { getCurrentWeather } from "../src/services/weather.service.js";

const originalFetch = globalThis.fetch;
const originalApiKey = process.env.WEATHER_API_KEY;

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalApiKey === undefined) {
    delete process.env.WEATHER_API_KEY;
  } else {
    process.env.WEATHER_API_KEY = originalApiKey;
  }
});

test("weather service keeps the provider key server-side and normalizes its response", async () => {
  let requestedUrl;
  process.env.WEATHER_API_KEY = "server-only-key";
  globalThis.fetch = async (url) => {
    requestedUrl = new URL(url);
    return new Response(
      JSON.stringify({
        name: "Kandy",
        sys: { country: "LK" },
        main: { temp: 27, feels_like: 29, humidity: 75, pressure: 1008 },
        wind: { speed: 2.4 },
        weather: [{ description: "light rain", icon: "10d" }],
        dt: 1000,
      }),
      { status: 200, headers: { "content-type": "application/json" } },
    );
  };

  const weather = await getCurrentWeather({ city: "Kandy" });

  assert.equal(requestedUrl.searchParams.get("q"), "Kandy");
  assert.equal(requestedUrl.searchParams.get("appid"), "server-only-key");
  assert.equal(requestedUrl.searchParams.get("units"), "metric");
  assert.equal(weather.city, "Kandy");
  assert.equal(weather.temperature, 27);
  assert.equal(weather.country, "LK");
  assert.equal(JSON.stringify(weather).includes("server-only-key"), false);
});

test("weather service maps provider not-found responses", async () => {
  process.env.WEATHER_API_KEY = "server-only-key";
  globalThis.fetch = async () => new Response("{}", { status: 404 });

  await assert.rejects(getCurrentWeather({ city: "Unknown place" }), {
    status: 404,
    message: "No weather data found for that location",
  });
});
