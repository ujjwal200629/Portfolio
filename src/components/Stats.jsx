import React, { useEffect, useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';

const StatCounter = ({ value, label, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    // Extract target number from string like "50+" or "8"
    const target = parseInt(value, 10);
    if (isNaN(target)) return;

    const increment = target / (duration / 16); // ~60fps
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [hasStarted, value, duration]);

  // Keep suffix like "+" if it was in the original value
  const suffix = value.replace(/[0-9]/g, '');

  return (
    <div ref={elementRef} className="stat-card">
      <div className="stat-number">{count}{suffix}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
};

const Stats = () => {
  const statsData = [
    { value: '15+', label: 'Projects Delivered' },
    { value: '8+', label: 'Clients Served' },
    { value: '10+', label: 'Technologies Mastered' },
    { value: '3+', label: 'Years of Learning' }
  ];

  return (
    <section className="section stats-section">
      <div className="container">
        <ScrollReveal>
          <div className="stats-grid">
            {statsData.map((stat, index) => (
              <StatCounter
                key={index}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </ScrollReveal>
      </div>
      <style>{`
        .stats-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          padding: 5rem 2rem;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          text-align: center;
        }
        .stat-card {
          padding: 1.5rem;
        }
        .stat-number {
          font-family: var(--font-serif);
          font-size: 3.5rem;
          font-weight: 500;
          color: var(--accent-gold);
          line-height: 1;
          margin-bottom: 0.5rem;
        }
        .stat-label {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-secondary);
          font-weight: 500;
        }
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 2.5rem 1rem;
          }
          .stat-number {
            font-size: 2.75rem;
          }
        }
        @media (max-width: 480px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Stats;
