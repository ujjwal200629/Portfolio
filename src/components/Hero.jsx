import React from 'react';
import ParticleBackground from './ParticleBackground';
import MagneticButton from './MagneticButton';
import ScrollReveal from './ScrollReveal';
import { ArrowRight, Download } from 'lucide-react';

const Hero = ({ theme }) => {
  const handleScrollToSection = (id) => {
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="section hero-section">
      <ParticleBackground theme={theme} />
      
      <div className="container hero-container">
        <div className="hero-content">
          <ScrollReveal className="reveal-delay-1">
            <span className="hero-subtitle">
              AI Automation Engineer • Software Developer • Data Analyst
            </span>
          </ScrollReveal>
          
          <ScrollReveal className="reveal-delay-2">
            <h1 className="hero-title">
              Building <span>AI-Powered Automations</span>, Intelligent Business Systems & Scalable Software Solutions.
            </h1>
          </ScrollReveal>
          
          <ScrollReveal className="reveal-delay-3">
            <p className="hero-description">
              I develop automation platforms, CRM solutions, analytics dashboards, and intelligent software systems that help businesses improve efficiency and make data-driven decisions.
            </p>
          </ScrollReveal>
          
          <ScrollReveal className="reveal-delay-4">
            <div className="hero-ctas">
              <MagneticButton
                className="btn-primary"
                onClick={() => handleScrollToSection('projects')}
              >
                View Projects <ArrowRight size={16} />
              </MagneticButton>

              <a
                href="/resume.pdf"
                download="Ujjwal_Dwivedi_Resume.pdf"
                className="btn btn-secondary interactive-item"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                Download Resume <Download size={14} />
              </a>
              
              <MagneticButton
                className="btn-secondary"
                onClick={() => handleScrollToSection('contact')}
              >
                Contact Me
              </MagneticButton>
            </div>
          </ScrollReveal>
        </div>

        <div className="hero-image-wrapper">
          <ScrollReveal className="reveal-delay-2">
            <div className="hero-image-frame">
              <img
                src="/profile_portrait.png"
                alt="Ujjwal Dwivedi Portrait"
                className="hero-image"
              />
              <div className="hero-image-glow"></div>
              
              {/* Glassmorphic Badge 1 */}
              <div className="floating-badge badge-top-left interactive-item">
                <div className="badge-glow"></div>
                <div className="badge-content">
                  <span className="badge-dot blue"></span>
                  <span>AI Automations</span>
                </div>
              </div>
              
              {/* Glassmorphic Badge 2 */}
              <div className="floating-badge badge-bottom-right interactive-item">
                <div className="badge-glow"></div>
                <div className="badge-content">
                  <span className="badge-dot gold"></span>
                  <span>FastAPI & Python</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="scroll-indicator" onClick={() => handleScrollToSection('about')}>
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span className="scroll-text">Scroll to explore</span>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding-top: 100px;
          background-color: var(--bg-primary);
        }
        .hero-container {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 4rem;
          align-items: center;
          z-index: 1;
        }
        .hero-content {
          max-width: 700px;
        }
        .hero-subtitle {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--accent-gold);
          display: inline-block;
          margin-bottom: 1.5rem;
        }
        .hero-title {
          font-size: 4rem;
          line-height: 1.05;
          margin-bottom: 2rem;
          color: var(--text-primary);
        }
        .hero-title span {
          font-style: italic;
          color: var(--text-secondary);
          background: linear-gradient(120deg, var(--text-primary), var(--accent-gold));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .hero-description {
          font-size: 1.1rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
        }
        .hero-ctas {
          display: flex;
          gap: 1.5rem;
          align-items: center;
        }
        
        /* Hero Image Layout */
        .hero-image-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }
        .hero-image-frame {
          position: relative;
          width: 320px;
          height: 420px;
          border-radius: 28px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 10px;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: var(--card-shadow);
          animation: floatPortrait 6s ease-in-out infinite;
        }
        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 20px;
          transition: var(--transition-smooth);
        }
        .hero-image-frame:hover .hero-image {
          transform: scale(1.03);
        }
        .hero-image-glow {
          position: absolute;
          top: -10%;
          left: -10%;
          width: 120%;
          height: 120%;
          background: radial-gradient(circle, rgba(59, 130, 246, 0.22) 0%, transparent 60%);
          z-index: -1;
          pointer-events: none;
          filter: blur(20px);
        }

        @keyframes floatPortrait {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
        
        /* Floating Badge styles */
        .floating-badge {
          position: absolute;
          padding: 0.75rem 1.25rem;
          background: rgba(18, 18, 22, 0.85);
          border: 1px solid var(--border-color);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
          z-index: 2;
          transition: var(--transition-smooth);
        }
        .floating-badge:hover {
          transform: scale(1.05) translateY(-2px);
          border-color: var(--accent-gold);
        }
        .badge-top-left {
          top: 15%;
          left: -20%;
        }
        .badge-bottom-right {
          bottom: 15%;
          right: -20%;
        }
        .badge-content {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-primary);
        }
        .badge-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }
        .badge-dot.blue { background-color: var(--accent-blue); }
        .badge-dot.gold { background-color: var(--accent-gold); }

        /* Scroll indicator mouse */
        .scroll-indicator {
          position: absolute;
          bottom: 2.5rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          z-index: 1;
        }
        .mouse {
          width: 20px;
          height: 32px;
          border: 1px solid var(--text-tertiary);
          border-radius: 20px;
          position: relative;
        }
        .wheel {
          width: 2px;
          height: 6px;
          background-color: var(--accent-gold);
          border-radius: 2px;
          position: absolute;
          top: 6px;
          left: 50%;
          transform: translateX(-50%);
          animation: scrollWheel 1.6s infinite ease-out;
        }
        .scroll-text {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--text-tertiary);
        }

        @keyframes scrollWheel {
          0% {
            opacity: 1;
            transform: translate(-50%, 0);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, 12px);
          }
        }

        @media (max-width: 991px) {
          .hero-container {
            display: flex;
            flex-direction: column-reverse;
            gap: 4rem;
            text-align: center;
            padding-bottom: 4rem;
          }
          .hero-content {
            margin: 0 auto;
          }
          .hero-ctas {
            justify-content: center;
          }
          .badge-top-left {
            left: -5%;
          }
          .badge-bottom-right {
            right: -5%;
          }
        }
        @media (max-width: 480px) {
          .hero-title {
            font-size: 2.75rem;
          }
          .hero-ctas {
            flex-direction: column;
            width: 100%;
          }
          .hero-ctas .btn {
            width: 100%;
          }
          .hero-image-frame {
            width: 260px;
            height: 350px;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
