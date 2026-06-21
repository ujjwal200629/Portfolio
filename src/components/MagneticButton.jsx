import React, { useRef, useState, useEffect } from 'react';

const MagneticButton = ({ children, className = '', onClick, ...props }) => {
  const buttonRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = button.getBoundingClientRect();
      
      // Calculate relative distance between cursor and center of button
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      // Magnetic pull force multiplier (limit how far the button moves)
      const pull = 0.25; 
      
      setPosition({ x: x * pull, y: y * pull });
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    button.addEventListener('mousemove', handleMouseMove);
    button.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      button.removeEventListener('mousemove', handleMouseMove);
      button.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const { x, y } = position;
  const style = {
    transform: `translate3d(${x}px, ${y}px, 0)`,
    transition: x === 0 && y === 0 ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'transform 0.1s linear',
  };

  return (
    <button
      ref={buttonRef}
      className={`btn ${className}`}
      style={style}
      onClick={onClick}
      {...props}
    >
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 'inherit', pointerEvents: 'none' }}>
        {children}
      </span>
    </button>
  );
};

export default MagneticButton;
