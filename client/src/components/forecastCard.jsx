import { useState } from 'react';

const ForecastCard = ({ forecast, unit }) => {
  const [activeDay, setActiveDay] = useState(0);

  const formatDay = (dateStr, index) => {
    if (index === 0) return 'Today';
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' });
  };

  const formatHour = (timeStr) =>
    new Date(timeStr).toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });

  const selectedDay = forecast[activeDay];

  return (
    <>
      <div className="section-header">
        <span className="section-title">5-Day Forecast</span>
      </div>
      <div className="forecast-grid">
        {forecast.map((day, i) => {
          const maxTemp = unit === 'c' ? day.max_c : day.max_f;
          const minTemp = unit === 'c' ? day.min_c : day.min_f;
          return (
            <div key={day.date} className={`forecast-card ${i === activeDay ? 'active' : ''}`} onClick={() => setActiveDay(i)}>
              <span className="forecast-day">{formatDay(day.date, i)}</span>
              <img src={`https:${day.condition.icon}`} alt={day.condition.text} className="forecast-icon" />
              <div className="forecast-temps">
                <span className="forecast-max">{Math.round(maxTemp)}°</span>
                <span className="forecast-min">{Math.round(minTemp)}°</span>
              </div>
              {day.daily_chance_of_rain > 0 && (
                <span className="forecast-rain">💧 {day.daily_chance_of_rain}%</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="section-header">
        <span className="section-title">Sun</span>
      </div>
      <div className="sun-row">
        <div className="sun-badge">🌅 {selectedDay.sunrise}</div>
        <div className="sun-badge">🌇 {selectedDay.sunset}</div>
      </div>

      <div className="section-header" style={{ marginTop: '1.25rem' }}>
        <span className="section-title">Hourly — {formatDay(selectedDay.date, activeDay)}</span>
      </div>
      <div className="hourly-scroll">
        {selectedDay.hours.map((hour) => {
          const temp = unit === 'c' ? hour.temp_c : hour.temp_f;
          const isCurrent =
            activeDay === 0 && Math.abs(new Date(hour.time).getHours() - new Date().getHours()) <= 1;
          return (
            <div key={hour.time} className={`hourly-card ${isCurrent ? 'active' : ''}`}>
              <span className="hourly-time">{formatHour(hour.time)}</span>
              <img src={`https:${hour.condition.icon}`} alt={hour.condition.text} className="hourly-icon" />
              <span className="hourly-temp">{Math.round(temp)}°</span>
              {hour.chance_of_rain > 0 && <span className="hourly-rain">💧{hour.chance_of_rain}%</span>}
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ForecastCard;