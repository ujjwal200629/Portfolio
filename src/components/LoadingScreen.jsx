import React, { useEffect, useState } from 'react';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Increment loading progress smoothly
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsHidden(true);
            setTimeout(onComplete, 800); // Wait for the transition slide to finish
          }, 400);
          return 100;
        }
        // Increments with random organic amounts
        const increment = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className={`loader-container ${isHidden ? 'hidden' : ''}`}>
      <div className="loader-logo">
        UJJWAL DWIVEDI
      </div>
      <div style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '0.8rem',
        letterSpacing: '0.2em',
        color: 'var(--text-tertiary)',
        marginTop: '1rem',
        textTransform: 'uppercase'
      }}>
        AI Automation Engineer & Developer
      </div>
      <div className="loader-bar-bg">
        <div className="loader-bar" style={{ width: `${progress}%` }}></div>
      </div>
      <div style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '0.85rem',
        color: 'var(--accent-gold)',
        marginTop: '0.5rem',
        fontWeight: '300'
      }}>
        {progress}%
      </div>
    </div>
  );
};

export default LoadingScreen;
