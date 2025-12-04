import './App.css'
import ScratchCard from './components/ScratchCard'

function App() {
  return (
    <div className="app-container">
      <div className="mobile-frame">
        <div className="mobile-notch"></div>
        <div className="mobile-screen">
          <div className="mobile-content">
            {/* Background image visible */}
          </div>
        </div>
        <div className="mobile-home-indicator"></div>
      </div>
      
      <div className="scratch-card-test">
        <ScratchCard 
          width={400} 
          height={400}
          prizeImage="/myntra-scaracth.jpg"
        />
      </div>
    </div>
  )
}

export default App
