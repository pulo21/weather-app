const getUVLabel = (uv) => {
  if (uv <= 2) return 'Low';
  if (uv <= 5) return 'Moderate';
  if (uv <= 7) return 'High';
  if (uv <= 10) return 'Very High';
  return 'Extreme';
};

const WeatherCard = ({ data, unit }) => {
  const { location, current } = data;
  const temp = unit === 'c' ? current.temp_c : current.temp_f;
  const feels = unit === 'c' ? current.feelslike_c : current.feelslike_f;
  const unitLabel = unit === 'c' ? '°C' : '°F';

  const formatLocalTime = (localtime) =>
    new Date(localtime).toLocaleString('en-US', {
      weekday: 'long', hour: 'numeric', minute: '2-digit', hour12: true,
    });

  return (
    <div className="weather-card">
      <div className="weather-card-top">
        <div className="weather-location">
          <h2>{location.name}</h2>
          <div className="weather-location-sub">
            {location.region ? `${location.region}, ` : ''}{location.country}
          </div>
          <div className="weather-localtime">{formatLocalTime(location.localtime)}</div>
        </div>
        <img src={`https:${current.condition.icon}`} alt={current.condition.text} className="weather-condition-icon" />
      </div>

      <div className="weather-temp-row">
        <span className="weather-temp">{Math.round(temp)}</span>
        <span className="weather-temp-unit">{unitLabel}</span>
      </div>
      <div className="weather-condition-text">{current.condition.text}</div>
      <div className="weather-feels">Feels like {Math.round(feels)}{unitLabel}</div>

      <div className="weather-divider" />

      <div className="weather-stats">
        <div className="weather-stat">
          <span className="weather-stat-label">Humidity</span>
          <span className="weather-stat-value">{current.humidity}%</span>
        </div>
        <div className="weather-stat">
          <span className="weather-stat-label">Wind</span>
          <span className="weather-stat-value">{current.wind_kph} km/h</span>
          <span className="weather-stat-sub">{current.wind_dir}</span>
        </div>
        <div className="weather-stat">
          <span className="weather-stat-label">Visibility</span>
          <span className="weather-stat-value">{current.vis_km} km</span>
        </div>
        <div className="weather-stat">
          <span className="weather-stat-label">UV Index</span>
          <span className="weather-stat-value">{current.uv}</span>
          <span className="weather-stat-sub">{getUVLabel(current.uv)}</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;