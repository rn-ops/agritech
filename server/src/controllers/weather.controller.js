import { getCurrentWeather } from "../services/weather.service.js";

export async function currentWeather(request, response) {
  const weather = await getCurrentWeather(request.query);
  response.json({ success: true, data: { weather } });
}
