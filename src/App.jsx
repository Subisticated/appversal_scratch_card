import { useState } from 'react'
import './App.css'
import ScratchCard from './components/ScratchCard'

function App() {
  const [resetKey, setResetKey] = useState(0);

  const handleReset = () => {
    setResetKey(prev => prev + 1);
  };

  return (
    <div className="app-container">
      <div className="mobile-frame">
        <div className="mobile-notch"></div>
        <div className="mobile-screen">
          <div className="mobile-content">
            <ScratchCard 
              key={resetKey}
              width={280} 
              height={280}
              scratchRadius={25}
              prizeImage="/myntra-scaracth.jpg"
              hideResetButton={true}
            />
          </div>
        </div>
        <div className="mobile-home-indicator"></div>
      </div>
      
      <button className="external-reset-button" onClick={handleReset}>
        Reset Card
      </button>
    </div>
  )
}

export default App
