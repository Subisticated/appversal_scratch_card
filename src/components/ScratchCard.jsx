import { useEffect, useRef, useState } from 'react';
import './ScratchCard.css';

function ScratchCard({ width = 300, height = 400, coverColor = '#C0C0C0', scratchRadius = 20, prizeImage }) {
  const canvasRef = useRef(null);
  const [isScratching, setIsScratching] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const scratchedPixels = useRef(0);
  const totalPixels = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = width;
    canvas.height = height;
    
    // Draw scratch-off layer
    ctx.fillStyle = coverColor;
    ctx.fillRect(0, 0, width, height);
    
    // Add "Scratch Here" text
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch Here!', width / 2, height / 2);
    
    totalPixels.current = width * height;
  }, [width, height, coverColor]);

  const scratch = (x, y) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    
    // Adjust coordinates relative to canvas
    const canvasX = x - rect.left;
    const canvasY = y - rect.top;
    
    // Use destination-out to make scratched area transparent
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(canvasX, canvasY, scratchRadius, 0, Math.PI * 2);
    ctx.fill();
    
    checkScratchPercentage();
  };

  const checkScratchPercentage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    
    let transparent = 0;
    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] < 128) transparent++;
    }
    
    const scratchedPercent = (transparent / totalPixels.current) * 100;
    
    // Auto-reveal at 70% scratched
    if (scratchedPercent > 50 && !isRevealed) {
      setIsRevealed(true);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const handleMouseDown = (e) => {
    setIsScratching(true);
    scratch(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    if (!isScratching) return;
    scratch(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    setIsScratching(false);
  };

  const handleTouchStart = (e) => {
    e.preventDefault();
    setIsScratching(true);
    const touch = e.touches[0];
    scratch(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e) => {
    e.preventDefault();
    if (!isScratching) return;
    const touch = e.touches[0];
    scratch(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e) => {
    e.preventDefault();
    setIsScratching(false);
  };

  const resetCard = () => {
    setIsRevealed(false);
    scratchedPixels.current = 0;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = coverColor;
    ctx.fillRect(0, 0, width, height);
    
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 24px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Scratch Here!', width / 2, height / 2);
  };

  return (
    <div className="scratch-card-container">
      <div className="scratch-card-wrapper" style={{ width, height }}>
        {/* Prize/Content Layer */}
        <div className="prize-layer">
          {prizeImage ? (
            <img src={prizeImage} width={300} height={300} alt="Prize" className="prize-image" />
          ) : (
            <>
              <h2>Congratulations!</h2>
              <p className="prize-amount">$100</p>
              <p className="prize-text">You won a prize!</p>
            </>
          )}
        </div>
        
        {/* Scratch Layer */}
        <canvas
          ref={canvasRef}
          className="scratch-canvas"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          style={{ 
            cursor: isScratching ? 'grabbing' : 'grab',
            touchAction: 'none'
          }}
        />
      </div>
      
      <button className="reset-button" onClick={resetCard}>
        Reset Card
      </button>
    </div>
  );
}

export default ScratchCard;
