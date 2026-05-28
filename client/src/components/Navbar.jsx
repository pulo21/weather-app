const Navbar = ({ unit, onUnitChange }) => {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-logo">
          <div className="navbar-logo-icon">☁</div>
          <span>Nimbus</span>
        </div>
        <div className="navbar-actions">
          <div className="unit-toggle">
            <button className={`unit-btn ${unit === 'c' ? 'active' : ''}`} onClick={() => onUnitChange('c')}>°C</button>
            <button className={`unit-btn ${unit === 'f' ? 'active' : ''}`} onClick={() => onUnitChange('f')}>°F</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;