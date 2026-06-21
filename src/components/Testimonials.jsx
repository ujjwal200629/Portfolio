import React, { useState, useEffect, useRef } from 'react';
import ScrollReveal from './ScrollReveal';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoPlayRef = useRef(null);

  const testimonialsData = [
    {
      quote: "Ujjwal built our CRM document automation system from the ground up. He transformed what used to be a tedious, error-prone contract compilation process into a single-click workflow. Our operations are now significantly more efficient.",
      author: "Marcus Chen",
      role: "Operations Director",
      company: "Western Agro Exports"
    },
    {
      quote: "The Bulk Email Sender platform Ujjwal developed is extremely reliable. We manage campaigns seamlessly and the delivery rate is stellar. He was highly professional and attentive to all our technical requirements.",
      author: "Sarah Jenkins",
      role: "Marketing Lead",
      company: "EduBoost Academy"
    },
    {
      quote: "His automated pharmaceutical sales inventory dashboards and visualization tools gave our supply chain team incredible clarity. He took our complex spreadsheets and compiled them into clean, automated views.",
      author: "Rajesh Kumar",
      role: "Supply Chain Manager",
      company: "PharmaLink Solutions"
    }
  ];

  const startAutoPlay = () => {
    stopAutoPlay();
    autoPlayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  const handlePrev = () => {
    stopAutoPlay();
    setActiveIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
    startAutoPlay();
  };

  const handleNext = () => {
    stopAutoPlay();
    setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    startAutoPlay();
  };

  const handleDotClick = (idx) => {
    stopAutoPlay();
    setActiveIndex(idx);
    startAutoPlay();
  };

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">07 / Endorsements</span>
            <h2 className="section-title">Client <span>Testimonials</span></h2>
          </div>
        </ScrollReveal>

        <div
          className="carousel-container"
          onMouseEnter={stopAutoPlay}
          onMouseLeave={startAutoPlay}
        >
          {/* Quote Mark */}
          <div className="carousel-quote-mark">
            <Quote size={50} />
          </div>

          {/* Testimonial Slides */}
          <div className="carousel-track">
            {testimonialsData.map((item, idx) => (
              <div
                key={idx}
                className={`carousel-slide ${idx === activeIndex ? 'active' : ''}`}
              >
                <p className="testimonial-quote">"{item.quote}"</p>
                <div className="testimonial-author-meta">
                  <span className="author-name">{item.author}</span>
                  <span className="author-details">{item.role} • {item.company}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Controls */}
          <div className="carousel-controls">
            <button
              onClick={handlePrev}
              className="carousel-control-btn left interactive-item"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="carousel-dots">
              {testimonialsData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleDotClick(idx)}
                  className={`carousel-dot-btn interactive-item ${idx === activeIndex ? 'active' : ''}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="carousel-control-btn right interactive-item"
              aria-label="Next Testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .testimonials-section {
          background-color: var(--bg-primary);
        }
        
        .carousel-container {
          max-width: 800px;
          margin: 0 auto;
          position: relative;
          padding: 4rem 2rem 2rem 2rem;
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-radius: 24px;
          box-shadow: var(--card-shadow);
        }
        
        .carousel-quote-mark {
          position: absolute;
          top: 2rem;
          left: 2.5rem;
          color: rgba(212, 175, 55, 0.08);
          pointer-events: none;
        }
        
        .carousel-track {
          position: relative;
          min-height: 220px; /* stabilize slide heights */
          display: flex;
          overflow: hidden;
        }
        
        .carousel-slide {
          opacity: 0;
          visibility: hidden;
          width: 100%;
          position: absolute;
          top: 0;
          left: 0;
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), 
                      transform 0.6s cubic-bezier(0.16, 1, 0.3, 1),
                      visibility 0.6s;
          transform: translateX(30px);
        }
        
        .carousel-slide.active {
          opacity: 1;
          visibility: visible;
          transform: translateX(0);
          position: relative;
        }
        
        .testimonial-quote {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          line-height: 1.6;
          color: var(--text-primary);
          margin-bottom: 2rem;
          font-style: italic;
          font-weight: 300;
        }
        
        .testimonial-author-meta {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        
        .author-name {
          font-family: var(--font-sans);
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--accent-gold);
          letter-spacing: 0.02em;
        }
        
        .author-details {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          color: var(--text-tertiary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 500;
        }
        
        /* Carousel controls layout */
        .carousel-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 3rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }
        
        .carousel-control-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background: transparent;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .carousel-control-btn:hover {
          color: var(--text-primary);
          border-color: var(--text-primary);
          background: rgba(255, 255, 255, 0.03);
        }
        
        .carousel-dots {
          display: flex;
          gap: 0.5rem;
        }
        
        .carousel-dot-btn {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          border: none;
          background: var(--border-color);
          cursor: pointer;
          transition: var(--transition-fast);
        }
        
        .carousel-dot-btn.active {
          background: var(--accent-gold);
          width: 18px;
          border-radius: 3px;
        }

        @media (max-width: 768px) {
          .carousel-container {
            padding: 3rem 1.5rem 1.5rem 1.5rem;
          }
          .testimonial-quote {
            font-size: 1.15rem;
          }
          .carousel-track {
            min-height: 280px;
          }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
