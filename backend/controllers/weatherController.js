import axios from 'axios';
import SearchHistory from '../models/SearchHistory.js';

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;
console.log('API KEY:', WEATHER_API_KEY); // ← add this
const WEATHER_API_BASE = 'http://api.weatherapi.com/v1';

export const getWeatherByCity = async (req, res, next) => {
  try {
    const { city } = req.params;
    const response = await axios.get(`${WEATHER_API_BASE}/forecast.json`, {
      params: { key: WEATHER_API_KEY, q: city, days: 5, aqi: 'no', alerts: 'no' },
    });
    const data = formatWeatherResponse(response.data);
    await SearchHistory.addSearch({
      city: response.data.location.name,
      country: response.data.location.country,
      lat: response.data.location.lat,
      lon: response.data.location.lon,
    });
    res.json(data);
  } catch (error) {
    if (error.response?.status === 400) {
      res.status(404);
      return next(new Error('City not found. Please check the name and try again.'));
    }
    next(error);
  }
};

export const getWeatherByCoords = async (req, res, next) => {
  try {
    const { lat, lon } = req.query;
    if (!lat || !lon) {
      res.status(400);
      return next(new Error('Latitude and longitude are required.'));
    }
    const response = await axios.get(`${WEATHER_API_BASE}/forecast.json`, {
      params: { key: WEATHER_API_KEY, q: `${lat},${lon}`, days: 5, aqi: 'no', alerts: 'no' },
    });
    res.json(formatWeatherResponse(response.data));
  } catch (error) {
    next(error);
  }
};

export const getSearchHistory = async (req, res, next) => {
  try {
    const history = await SearchHistory.find()
      .sort({ searchedAt: -1 })
      .limit(10)
      .select('city country searchedAt -_id');
    res.json(history);
  } catch (error) {
    next(error);
  }
};

export const clearSearchHistory = async (req, res, next) => {
  try {
    await SearchHistory.deleteMany({});
    res.json({ message: 'Search history cleared.' });
  } catch (error) {
    next(error);
  }
};

const formatWeatherResponse = (raw) => {
  const { location, current, forecast } = raw;
  return {
    location: {
      name: location.name,
      region: location.region,
      country: location.country,
      lat: location.lat,
      lon: location.lon,
      localtime: location.localtime,
    },
    current: {
      temp_c: current.temp_c,
      temp_f: current.temp_f,
      feelslike_c: current.feelslike_c,
      feelslike_f: current.feelslike_f,
      condition: { text: current.condition.text, icon: current.condition.icon },
      wind_kph: current.wind_kph,
      wind_dir: current.wind_dir,
      humidity: current.humidity,
      pressure_mb: current.pressure_mb,
      vis_km: current.vis_km,
      uv: current.uv,
      is_day: current.is_day,
    },
    forecast: forecast.forecastday.map((day) => ({
      date: day.date,
      max_c: day.day.maxtemp_c,
      min_c: day.day.mintemp_c,
      max_f: day.day.maxtemp_f,
      min_f: day.day.mintemp_f,
      condition: { text: day.day.condition.text, icon: day.day.condition.icon },
      daily_chance_of_rain: day.day.daily_chance_of_rain,
      sunrise: day.astro.sunrise,
      sunset: day.astro.sunset,
      hours: day.hour
        .filter((_, i) => i % 3 === 0)
        .map((h) => ({
          time: h.time,
          temp_c: h.temp_c,
          temp_f: h.temp_f,
          condition: { text: h.condition.text, icon: h.condition.icon },
          chance_of_rain: h.chance_of_rain,
        })),
    })),
  };
};