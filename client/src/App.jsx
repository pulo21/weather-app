import { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import './styles/index.css';
import './styles/App.css';

function App() {
  const [unit, setUnit] = useState('c');
  return (
    <div className="app">
      <Navbar unit={unit} onUnitChange={setUnit} />
      <Home unit={unit} />
    </div>
  );
}

export default App;