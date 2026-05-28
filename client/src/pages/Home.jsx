import { useState, useEffect, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastCard from '../components/forecastCard';
import Loader from '../components/Loader';
import {
  fetchWeatherByCity,
  fetchWeatherByCoords,
  fetchSearchHistory,
  deleteSearchHistory,
} from '../services/weatherService';

const Home = ({ unit }) => {
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => { loadHistory(); }, []);

  const loadHistory = async () => {
    try {
      const data = await fetchSearchHistory();
      setHistory(data);
    } catch { /* non-critical */ }
  };

  const handleSearch = useCallback(async (city) => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
      await loadHistory();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch weather. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }
    setLocating(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        try {
          const data = await fetchWeatherByCoords(coords.latitude, coords.longitude);
          setWeather(data);
        } catch (err) {
          setError(err.response?.data?.message || 'Could not get weather for your location.');
        } finally { setLocating(false); }
      },
      () => {
        setError('Location access denied. Please allow location or search manually.');
        setLocating(false);
      }
    );
  };

  const handleClearHistory = async () => {
    try {
      await deleteSearchHistory();
      setHistory([]);
    } catch { /* silently fail */ }
  };

  const formatHistoryTime = (dateStr) => {
    const diffMins = Math.floor((new Date() - new Date(dateStr)) / 60000);
    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <main className="app-main">
      <SearchBar onSearch={handleSearch} onLocate={handleLocate} loading={loading || locating} />

      {history.length > 0 && !loading && (
        <div className="history-section">
          <div className="section-header">
            <span className="section-title">Recent Searches</span>
            <button className="btn-clear-history" onClick={handleClearHistory}>Clear</button>
          </div>
          <div className="history-list">
            {history.map((item, i) => (
              <button key={i} className="history-chip" onClick={() => handleSearch(item.city)}>
                <span>{item.city}</span>
                <span className="history-chip-time">{formatHistoryTime(item.searchedAt)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {error && (
        <div className="error-banner" style={{ marginTop: '1rem' }}>
          <span>⚠️</span><span>{error}</span>
        </div>
      )}

      {(loading || locating) && (
        <Loader message={locating ? 'Detecting your location...' : 'Fetching weather data...'} />
      )}

      {weather && !loading && !locating && (
        <>
          <div style={{ marginTop: '1.5rem' }}>
            <WeatherCard data={weather} unit={unit} />
          </div>
          <div style={{ marginTop: '0.5rem' }}>
            <ForecastCard forecast={weather.forecast} unit={unit} />
          </div>
        </>
      )}

      {!weather && !loading && !locating && !error && (
        <div className="empty-state">
          <div className="empty-state-icon">🌤</div>
          <h3>No weather data yet</h3>
          <p>Search for a city or use your current location to get started.</p>
        </div>
      )}
    </main>
  );
};

export default Home;