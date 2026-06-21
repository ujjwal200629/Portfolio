import React, { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({ children, className = '', delayClass = '', threshold = 0.1 }) => {
  const domRef = useRef();
  const [isVisible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setVisible(true);
          // Once it reveals, we don't need to observe it anymore (prevents animations flashing out/in repeatedly)
          observer.unobserve(entry.target);
        }
      });
    }, { threshold });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  return (
    <div
      ref={domRef}
      className={`reveal ${isVisible ? 'active' : ''} ${delayClass} ${className}`}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
