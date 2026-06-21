import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Layers, Terminal, Sparkles, Database, GitBranch, Cpu } from 'lucide-react';

const TechStack = () => {
  const [hoveredTech, setHoveredTech] = useState(null);

  const technologies = [
    {
      name: 'Python',
      icon: <Terminal size={24} />,
      level: 'Expert',
      useCase: 'AI Agents, APIs & Data Mining',
      projects: '15+ Projects',
      glow: 'rgba(212, 175, 55, 0.15)' // gold
    },
    {
      name: 'FastAPI',
      icon: <Cpu size={24} />,
      level: 'Advanced',
      useCase: 'Asynchronous REST APIs',
      projects: '8+ Projects',
      glow: 'rgba(59, 130, 246, 0.15)' // blue
    },
    {
      name: 'React',
      icon: <Layers size={24} />,
      level: 'Advanced',
      useCase: 'Premium Interactive Frontends',
      projects: '5+ Projects',
      glow: 'rgba(59, 130, 246, 0.15)' // blue
    },
    {
      name: 'SQL',
      icon: <Database size={24} />,
      level: 'Expert',
      useCase: 'Query Refactoring & Schema Modeling',
      projects: '12+ Projects',
      glow: 'rgba(16, 185, 129, 0.15)' // emerald
    },
    {
      name: 'Power BI',
      icon: <Layers size={24} />,
      level: 'Advanced',
      useCase: 'Executive Modeling & Dashboards',
      projects: '6+ Projects',
      glow: 'rgba(212, 175, 55, 0.15)' // gold
    },
    {
      name: 'Docker',
      icon: <Cpu size={24} />,
      level: 'Intermediate',
      useCase: 'Isolated Deployments & Containers',
      projects: '5+ Projects',
      glow: 'rgba(59, 130, 246, 0.15)' // blue
    },
    {
      name: 'Git',
      icon: <GitBranch size={24} />,
      level: 'Expert',
      useCase: 'CI/CD Pipelines & VCS Systems',
      projects: '20+ Projects',
      glow: 'rgba(16, 185, 129, 0.15)' // emerald
    },
    {
      name: 'PostgreSQL',
      icon: <Database size={24} />,
      level: 'Advanced',
      useCase: 'Relational storage & Vector search',
      projects: '8+ Projects',
      glow: 'rgba(16, 185, 129, 0.15)' // emerald
    },
    {
      name: 'MySQL',
      icon: <Database size={24} />,
      level: 'Advanced',
      useCase: 'High-availability transactional data',
      projects: '10+ Projects',
      glow: 'rgba(59, 130, 246, 0.15)' // blue
    },
    {
      name: 'OpenAI APIs',
      icon: <Sparkles size={24} />,
      level: 'Advanced',
      useCase: 'RAG Systems & Autonomous Agents',
      projects: '5+ Projects',
      glow: 'rgba(212, 175, 55, 0.15)' // gold
    }
  ];

  const handleMouseMove = (e, index) => {
    const card = document.getElementById(`tech-card-${index}`);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="tech-stack" className="section tech-wall-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">06 / Stack</span>
            <h2 className="section-title">Interactive <span>Tech Wall</span></h2>
          </div>
        </ScrollReveal>

        <div className="tech-wall-grid">
          {technologies.map((tech, idx) => (
            <ScrollReveal
              key={tech.name}
              className={`reveal-delay-${(idx % 4) + 1}`}
            >
              <div
                id={`tech-card-${idx}`}
                className="glass-card tech-card interactive-item"
                style={{ '--glow-color': tech.glow }}
                onMouseMove={(e) => handleMouseMove(e, idx)}
                onMouseEnter={() => setHoveredTech(idx)}
                onMouseLeave={() => setHoveredTech(null)}
              >
                <div className="tech-icon-wrapper">
                  {tech.icon}
                </div>
                <span className="tech-name">{tech.name}</span>
                
                {/* Custom glowing border indicator */}
                <div className="tech-glow-indicator"></div>

                {/* Interactive dynamic tooltip */}
                <div className={`tech-tooltip ${hoveredTech === idx ? 'show' : ''}`}>
                  <div className="tooltip-title">{tech.name} • {tech.level}</div>
                  <div className="tooltip-line"></div>
                  <div className="tooltip-detail"><strong>Use Case:</strong> {tech.useCase}</div>
                  <div className="tooltip-detail"><strong>Exposure:</strong> {tech.projects}</div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .tech-wall-section {
          background-color: var(--bg-primary);
        }
        
        .tech-wall-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 1.5rem;
          max-width: 1000px;
          margin: 0 auto;
          position: relative;
        }
        
        .tech-card {
          padding: 2rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          border-radius: 16px;
          cursor: pointer;
          position: relative;
          min-height: 140px;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), 
                      border-color 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .tech-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(300px circle at var(--mouse-x, 0) var(--mouse-y, 0), var(--glow-color, rgba(255, 255, 255, 0.04)), transparent 60%);
          z-index: 1;
          pointer-events: none;
        }
        
        .tech-card:hover {
          transform: scale(1.05) translateY(-5px);
          border-color: var(--accent-gold);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        }
        
        .tech-icon-wrapper {
          color: var(--text-primary);
          transition: var(--transition-fast);
        }
        .tech-card:hover .tech-icon-wrapper {
          color: var(--accent-gold);
        }
        
        .tech-name {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-primary);
          letter-spacing: 0.05em;
        }
        
        /* Floating Tooltip styling */
        .tech-tooltip {
          position: absolute;
          bottom: 120%;
          left: 50%;
          transform: translateX(-50%) translateY(10px);
          background: rgba(10, 10, 12, 0.95);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid var(--accent-gold);
          padding: 1rem;
          border-radius: 8px;
          width: 220px;
          z-index: 10;
          pointer-events: none;
          opacity: 0;
          visibility: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1), 
                      transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                      visibility 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .tech-tooltip.show {
          opacity: 1;
          visibility: visible;
          transform: translateX(-50%) translateY(0);
        }
        .tooltip-title {
          font-family: var(--font-serif);
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 0.4rem;
        }
        .tooltip-line {
          height: 1px;
          background: var(--border-color);
          margin-bottom: 0.6rem;
        }
        .tooltip-detail {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          color: var(--text-secondary);
          line-height: 1.4;
          margin-bottom: 0.25rem;
        }
        .tooltip-detail strong {
          color: var(--text-primary);
        }

        @media (max-width: 900px) {
          .tech-wall-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 600px) {
          .tech-wall-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  );
};

export default TechStack;
