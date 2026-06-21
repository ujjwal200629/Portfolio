import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';

const Navbar = ({ theme, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'analytics-projects', label: 'Analytics' },
    { id: 'experience', label: 'Timeline' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background solid/glass trigger
      setIsScrolled(window.scrollY > 50);

      // Section highlighters
      const sections = navLinks.map(link => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 120; // offset

      sections.forEach(section => {
        if (!section) return;
        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPosition >= top && scrollPosition < top + height) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.getElementById(id);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <a href="#home" className="nav-logo" onClick={(e) => handleLinkClick(e, 'home')}>
            U.DWIVEDI
          </a>

          {/* Desktop Nav Links */}
          <ul className="nav-menu">
            {navLinks.map((link) => (
              <li key={link.id} className="nav-item">
                <a
                  href={`#${link.id}`}
                  className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            <button className="theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle Theme">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? 'open' : ''}`}>
        <ul className="mobile-menu-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`mobile-nav-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 999;
          transition: var(--transition-smooth);
          border-bottom: 1px solid transparent;
        }
        .navbar.scrolled {
          height: 70px;
          background: var(--glass-bg);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--glass-border);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.03);
        }
        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        .nav-logo {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          color: var(--text-primary);
        }
        .nav-menu {
          display: flex;
          list-style: none;
          gap: 2.25rem;
        }
        .nav-link {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          letter-spacing: 0.05em;
          text-transform: uppercase;
          position: relative;
          padding: 0.25rem 0;
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 1px;
          background-color: var(--accent-gold);
          transition: var(--transition-fast);
        }
        .nav-link.active {
          color: var(--text-primary);
        }
        .nav-link.active::after {
          width: 100%;
        }
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .theme-toggle-btn {
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: var(--transition-fast);
          border: 1px solid var(--border-color);
        }
        .theme-toggle-btn:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--text-primary);
        }
        .mobile-menu-toggle {
          display: none;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.5rem;
        }
        
        /* Mobile menu */
        .mobile-nav-overlay {
          position: fixed;
          top: 0;
          right: -100%;
          width: 100%;
          height: 100vh;
          background-color: var(--bg-primary);
          z-index: 998;
          display: flex;
          justify-content: center;
          align-items: center;
          transition: var(--transition-smooth);
        }
        .mobile-nav-overlay.open {
          right: 0;
        }
        .mobile-menu-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          list-style: none;
          gap: 2.5rem;
        }
        .mobile-nav-link {
          font-family: var(--font-serif);
          font-size: 2rem;
          color: var(--text-secondary);
        }
        .mobile-nav-link.active {
          color: var(--text-primary);
          font-style: italic;
        }

        @media (max-width: 900px) {
          .nav-menu {
            display: none;
          }
          .mobile-menu-toggle {
            display: block;
          }
        }
      `}</style>
    </>
  );
};

export default Navbar;
