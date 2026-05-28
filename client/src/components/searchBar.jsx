import { useState } from 'react';

const SearchBar = ({ onSearch, onLocate, loading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) onSearch(trimmed);
  };

  return (
    <div className="search-section">
      <span className="search-label">Search Location</span>
      <div className="search-form">
        <div className="search-input-wrapper">
          <span className="search-input-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="City name, e.g. London, Tokyo..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e)}
            disabled={loading}
          />
        </div>
        <button className="btn-search" onClick={handleSubmit} disabled={loading || !query.trim()}>
          Search
        </button>
        <button className="btn-locate" onClick={onLocate} disabled={loading} title="Use my location">
          📍
        </button>
      </div>
    </div>
  );
};

export default SearchBar;