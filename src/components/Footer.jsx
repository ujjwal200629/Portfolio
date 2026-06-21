import React from 'react';
import { Mail } from 'lucide-react';
import { Linkedin, Github } from './BrandIcons';

const Footer = () => {
  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <span className="footer-logo">U.DWIVEDI</span>
          <p className="footer-tagline">
            AI Automations & Scalable Software Solutions
          </p>
        </div>

        <div className="footer-links-row">
          <ul className="footer-nav">
            <li><a href="#home" onClick={(e) => handleScrollToSection(e, 'home')}>Home</a></li>
            <li><a href="#about" onClick={(e) => handleScrollToSection(e, 'about')}>About</a></li>
            <li><a href="#skills" onClick={(e) => handleScrollToSection(e, 'skills')}>Skills</a></li>
            <li><a href="#projects" onClick={(e) => handleScrollToSection(e, 'projects')}>Projects</a></li>
            <li><a href="#analytics-projects" onClick={(e) => handleScrollToSection(e, 'analytics-projects')}>Analytics</a></li>
            <li><a href="#experience" onClick={(e) => handleScrollToSection(e, 'experience')}>Timeline</a></li>
            <li><a href="#contact" onClick={(e) => handleScrollToSection(e, 'contact')}>Contact</a></li>
          </ul>

          <div className="footer-socials">
            <a href="https://github.com/ujjwal200629" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
            <a href="https://linkedin.com/in/ujjwal-dwivedi4450" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
            <a href="mailto:ujjwaldwivedi4450@gmail.com" aria-label="Email"><Mail size={16} /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p className="copyright-text">
            © {new Date().getFullYear()} Ujjwal Dwivedi. All rights reserved.
          </p>
          <p className="designed-text">
            Crafted for premium digital experiences.
          </p>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--bg-primary);
          border-top: 1px solid var(--border-color);
          padding: 5rem 2rem 2rem 2rem;
        }
        
        .footer-container {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 3rem;
          padding-bottom: 4rem;
        }
        
        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        
        .footer-logo {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: var(--text-primary);
        }
        
        .footer-tagline {
          font-size: 0.8rem;
          color: var(--text-tertiary);
        }
        
        .footer-links-row {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 1.5rem;
        }
        
        .footer-nav {
          display: flex;
          list-style: none;
          gap: 1.75rem;
          flex-wrap: wrap;
        }
        
        .footer-nav a {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }
        
        .footer-nav a:hover {
          color: var(--text-primary);
        }
        
        .footer-socials {
          display: flex;
          gap: 1rem;
        }
        
        .footer-socials a {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-secondary);
          transition: var(--transition-fast);
        }
        
        .footer-socials a:hover {
          color: var(--text-primary);
          border-color: var(--text-primary);
          background: rgba(255, 255, 255, 0.03);
        }
        
        /* Bottom */
        .footer-bottom {
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
        }
        
        .footer-bottom-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.75rem;
          color: var(--text-tertiary);
        }
        
        @media (max-width: 768px) {
          .footer-container {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .footer-links-row {
            align-items: center;
          }
          .footer-nav {
            justify-content: center;
          }
          .footer-bottom-container {
            flex-direction: column;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
