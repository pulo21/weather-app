import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
});

export const fetchWeatherByCity = async (city) => {
  const { data } = await API.get(`/weather/city/${encodeURIComponent(city)}`);
  return data;
};

export const fetchWeatherByCoords = async (lat, lon) => {
  const { data } = await API.get(`/weather/coords`, { params: { lat, lon } });
  return data;
};

export const fetchSearchHistory = async () => {
  const { data } = await API.get('/weather/history');
  return data;
};

export const deleteSearchHistory = async () => {
  const { data } = await API.delete('/weather/history');
  return data;
};