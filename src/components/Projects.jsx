import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { ExternalLink, Filter } from 'lucide-react';
import { Github } from './BrandIcons';

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'ai', label: 'AI & Automation' },
    { id: 'backend', label: 'Backend Systems' }
  ];

  const projectsData = [
    {
      id: 1,
      title: 'CRM Document Automation System',
      category: 'backend',
      tag: 'CRM Integration',
      desc: 'Developed an automated CRM-based document generation system that reduces manual paperwork and streamlines buyer documentation workflows.',
      tech: ['Document Automation', 'Workflow Optimization', 'CRM Integration', 'Business Process Automation'],
      metric: '82% workflow speedup',
      github: 'https://github.com/ujjwal200629/WESTERN-AGRO-CRM',
      live: 'https://github.com/ujjwal200629/WESTERN-AGRO-CRM',
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
    },
    {
      id: 2,
      title: 'Bulk Email Sender',
      category: 'backend',
      tag: 'Email Automation',
      desc: 'Built an email automation platform capable of sending personalized bulk emails efficiently while managing campaign workflows and communication processes.',
      tech: ['Email Automation', 'Campaign Management', 'Personalization', 'Scalable Delivery'],
      metric: '99.8% dispatch delivery',
      github: 'https://github.com/ujjwal200629/bulk-email-sender',
      live: 'https://github.com/ujjwal200629/bulk-email-sender',
      gradient: 'linear-gradient(135deg, #10b981 0%, #047857 100%)'
    },
    {
      id: 3,
      title: 'Assignment Solution Platform',
      category: 'ai',
      tag: 'Workflow Optimization',
      desc: 'Created a platform that automates educational workflow management and document generation while improving assignment handling efficiency.',
      tech: ['Automation', 'User Management', 'Document Processing', 'Workflow Optimization'],
      metric: '75% efficiency gain',
      github: 'https://github.com/ujjwal200629/assignment_solution',
      live: 'https://github.com/ujjwal200629/assignment_solution',
      gradient: 'linear-gradient(135deg, #d4af37 0%, #9a7b1c 100%)'
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projectsData
    : projectsData.filter(proj => proj.category === activeFilter);

  // Dynamic card hover coordinates tracker
  const handleMouseMove = (e, cardId) => {
    const card = document.getElementById(`project-card-${cardId}`);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">03 / Case Studies</span>
            <h2 className="section-title">Selected <span>Client Projects</span></h2>
          </div>
        </ScrollReveal>

        {/* Project Filters */}
        <ScrollReveal className="reveal-delay-1">
          <div className="project-filters">
            {filters.map((filt) => (
              <button
                key={filt.id}
                className={`filter-btn interactive-item ${activeFilter === filt.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(filt.id)}
              >
                {filt.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              className={`reveal-delay-${(idx % 3) + 1}`}
            >
              <div
                id={`project-card-${project.id}`}
                className="glass-card project-card interactive-item"
                onMouseMove={(e) => handleMouseMove(e, project.id)}
              >
                {/* Visual Asset Block */}
                <div className="project-media" style={{ background: project.gradient }}>
                  <div className="project-media-pattern"></div>
                  <span className="project-badge">{project.tag}</span>
                  
                  {/* Abstract UI representation */}
                  <div className="abstract-ui">
                    <div className="abstract-header">
                      <span className="dot"></span>
                      <span className="dot"></span>
                      <span className="dot"></span>
                    </div>
                    <div className="abstract-body">
                      <div className="abstract-line short"></div>
                      <div className="abstract-line long"></div>
                      <div className="abstract-line medium"></div>
                    </div>
                  </div>
                </div>

                {/* Content Block */}
                <div className="project-content">
                  <h4 className="project-title">{project.title}</h4>
                  <p className="project-desc">{project.desc}</p>
                  
                  {/* Tech stack tags */}
                  <div className="project-tech">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="project-divider"></div>

                  {/* Metrics and links */}
                  <div className="project-footer">
                    <div className="project-metric">
                      <span className="metric-label">Key Metric</span>
                      <span className="metric-value">{project.metric}</span>
                    </div>

                    <div className="project-links">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link-btn"
                        aria-label="GitHub Repository"
                      >
                        <Github size={16} />
                      </a>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link-btn primary"
                        aria-label="Live Demo"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .projects-section {
          background-color: var(--bg-primary);
        }
        .project-filters {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 4rem;
        }
        .filter-btn {
          background: transparent;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 0.6rem 1.25rem;
          border-radius: 50px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .filter-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
        }
        .filter-btn.active {
          color: var(--text-primary);
          border-color: var(--accent-gold);
          background: rgba(212, 175, 55, 0.05);
        }
        
        /* Grid */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        .project-card {
          padding: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          border-radius: 20px;
          overflow: hidden;
        }
        
        /* Card Media section */
        .project-media {
          height: 180px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: var(--transition-smooth);
        }
        .project-media-pattern {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px);
          background-size: 16px 16px;
          opacity: 0.3;
        }
        .project-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: rgba(10, 10, 12, 0.65);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          font-family: var(--font-sans);
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          font-weight: 600;
        }
        
        /* Abstract UI representing code/dashboards */
        .abstract-ui {
          width: 130px;
          height: 80px;
          background: rgba(10, 10, 12, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 0.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transform: translateY(15px);
          transition: var(--transition-smooth);
        }
        .project-card:hover .abstract-ui {
          transform: translateY(5px) scale(1.05);
        }
        .abstract-header {
          display: flex;
          gap: 3px;
        }
        .abstract-header .dot {
          width: 4px;
          height: 4px;
          background: rgba(255, 255, 255, 0.25);
          border-radius: 50%;
        }
        .abstract-body {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .abstract-line {
          height: 3px;
          background: rgba(255, 255, 255, 0.15);
          border-radius: 2px;
        }
        .abstract-line.short { width: 30%; }
        .abstract-line.medium { width: 60%; }
        .abstract-line.long { width: 85%; background: var(--accent-gold); }

        /* Project Content section */
        .project-content {
          padding: 2rem;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
        .project-title {
          font-family: var(--font-serif);
          font-size: 1.4rem;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
          line-height: 1.25;
        }
        .project-desc {
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .tech-tag {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
        }
        
        .project-divider {
          width: 100%;
          height: 1px;
          background: var(--border-color);
          margin-bottom: 1.25rem;
        }
        
        /* Metric and links */
        .project-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .project-metric {
          display: flex;
          flex-direction: column;
        }
        .metric-label {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-tertiary);
        }
        .metric-value {
          font-family: var(--font-serif);
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--accent-emerald);
        }
        .project-links {
          display: flex;
          gap: 0.5rem;
        }
        .project-link-btn {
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
        .project-link-btn:hover {
          color: var(--text-primary);
          border-color: var(--text-primary);
        }
        .project-link-btn.primary {
          background: var(--text-primary);
          color: var(--bg-primary);
          border-color: var(--text-primary);
        }
        .project-link-btn.primary:hover {
          background: transparent;
          color: var(--text-primary);
        }

        @media (max-width: 991px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 650px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          .project-filters {
            flex-wrap: wrap;
            gap: 0.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;
