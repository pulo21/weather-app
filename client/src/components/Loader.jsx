const Loader = ({ message = 'Fetching weather data...' }) => (
  <div className="loader-wrapper">
    <div className="loader-dots">
      <div className="loader-dot" />
      <div className="loader-dot" />
      <div className="loader-dot" />
    </div>
    <span>{message}</span>
  </div>
);

export default Loader;