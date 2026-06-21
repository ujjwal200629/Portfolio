import React, { useEffect, useState, useRef } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [ringPosition, setRingPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isHidden, setIsHidden] = useState(true);
  
  const ringRef = useRef(null);
  const positionRef = useRef({ x: 0, y: 0 });
  const ringPositionRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Detect mobile/touch devices
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      return;
    }

    setIsHidden(false);

    const handleMouseMove = (e) => {
      positionRef.current = { x: e.clientX, y: e.clientY };
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target &&
        (target.closest('a') ||
          target.closest('button') ||
          target.closest('.btn') ||
          target.closest('input') ||
          target.closest('textarea') ||
          target.closest('.interactive-item') ||
          target.closest('[role="button"]'))
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsHidden(true);
    };

    const handleMouseEnter = () => {
      setIsHidden(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth interpolation for the cursor ring (easing effect)
    let animationFrameId;
    const updateRingPosition = () => {
      const dx = positionRef.current.x - ringPositionRef.current.x;
      const dy = positionRef.current.y - ringPositionRef.current.y;
      
      // Easing speed coefficient: smaller is slower/smoother
      const ease = 0.15;
      
      ringPositionRef.current.x += dx * ease;
      ringPositionRef.current.y += dy * ease;
      
      setRingPosition({ x: ringPositionRef.current.x, y: ringPositionRef.current.y });
      
      animationFrameId = requestAnimationFrame(updateRingPosition);
    };

    updateRingPosition();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (isHidden) return null;

  return (
    <>
      {/* Dot cursor */}
      <div
        className="custom-cursor"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      />
      {/* Lagging ring cursor */}
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${isHovered ? 'custom-cursor-hovering' : ''}`}
        style={{
          left: `${ringPosition.x}px`,
          top: `${ringPosition.y}px`,
        }}
      />
    </>
  );
};

export default CustomCursor;
