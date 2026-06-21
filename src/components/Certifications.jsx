import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Award, CheckCircle2, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certificationsData = [
    {
      title: 'Foundations of Data Science',
      issuer: 'Google + Coursera',
      date: 'June 2026',
      id: null,
      verificationUrl: 'https://coursera.org/verify/4J7EB3B8OQLH',
      badgeColor: 'rgba(212, 175, 55, 0.15)', // Google Gold accent glow
      tags: ['Google', 'Data Science', 'Analytics', 'Statistics'],
      desc: "Completed Google's Foundations of Data Science course covering data-driven decision making, analytical thinking, statistical concepts, data interpretation, business insights, and data science fundamentals."
    },
    {
      title: 'Microsoft Azure SQL',
      issuer: 'Microsoft + Coursera',
      date: 'February 2026',
      id: null,
      verificationUrl: 'https://coursera.org/verify/7ADV9C05B1PW',
      badgeColor: 'rgba(59, 130, 246, 0.15)', // Microsoft Blue accent glow
      tags: ['Microsoft', 'Azure', 'SQL', 'Cloud Database'],
      desc: "Completed Microsoft's Azure SQL course covering cloud databases, SQL fundamentals, database administration, querying, optimization, and Azure data services."
    },
    {
      title: 'Introduction to Model Context Protocol (MCP)',
      issuer: 'Anthropic',
      date: 'May 2026',
      id: '8dv3fhi5m56c',
      verificationUrl: 'https://verify.skilljar.com/c/8dv3fhi5m56c',
      badgeColor: 'rgba(16, 185, 129, 0.15)', // Anthropic Emerald accent glow
      tags: ['Anthropic', 'MCP', 'AI Agents', 'Protocol'],
      desc: 'Completed training on Model Context Protocol (MCP), including AI tool integration, context management, agent communication standards, and modern AI application architecture.'
    }
  ];

  const handleMouseMove = (e, index) => {
    const card = document.getElementById(`cert-card-${index}`);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">05 / Accreditations</span>
            <h2 className="section-title">Verified <span>Certifications</span></h2>
          </div>
        </ScrollReveal>

        <div className="certifications-grid">
          {certificationsData.map((cert, idx) => (
            <ScrollReveal
              key={idx}
              className={`reveal-delay-${idx + 1}`}
            >
              <div
                id={`cert-card-${idx}`}
                className="glass-card cert-card interactive-item"
                style={{ '--glow-color': cert.badgeColor }}
                onMouseMove={(e) => handleMouseMove(e, idx)}
              >
                <div className="cert-card-header">
                  <div className="cert-seal" style={{ '--seal-color': cert.badgeColor }}>
                    <Award size={28} />
                  </div>
                  <div className="verified-badge">
                    <CheckCircle2 size={12} className="verify-icon" />
                    <span>Verified</span>
                  </div>
                </div>
                
                <div className="cert-body">
                  <h4 className="cert-title">{cert.title}</h4>
                  <span className="cert-issuer">{cert.issuer}</span>
                  
                  <p className="cert-desc">{cert.desc}</p>

                  <div className="cert-tags-row">
                    {cert.tags.map((tag) => (
                      <span key={tag} className="cert-tag-item">{tag}</span>
                    ))}
                  </div>

                  <div className="cert-meta">
                    <div className="meta-item">
                      <span className="meta-label">Issued</span>
                      <span className="meta-val">{cert.date}</span>
                    </div>
                    {cert.id && (
                      <div className="meta-item">
                        <span className="meta-label">Credential ID</span>
                        <span className="meta-val code-font">{cert.id}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="cert-footer">
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="verify-credential-btn"
                    aria-label={`Verify ${cert.title}`}
                  >
                    Verify Credential <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .certifications-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        
        .certifications-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .cert-card {
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          border-radius: 20px;
          min-height: 420px;
          transition: var(--transition-smooth);
        }

        .cert-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: radial-gradient(350px circle at var(--mouse-x, 0) var(--mouse-y, 0), var(--glow-color, rgba(255, 255, 255, 0.04)), transparent 60%);
          z-index: 1;
          pointer-events: none;
        }
        
        .cert-card:hover {
          border-color: var(--accent-gold);
          transform: translateY(-5px);
          box-shadow: 0 12px 40px 0 rgba(0, 0, 0, 0.5);
        }

        .cert-card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1.5rem;
        }
        
        .cert-seal {
          width: 54px;
          height: 54px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px dashed var(--seal-color, var(--accent-gold));
          color: var(--seal-color, var(--accent-gold));
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.02);
          transition: var(--transition-smooth);
        }
        .cert-card:hover .cert-seal {
          transform: rotate(15deg) scale(1.05);
          background: rgba(255, 255, 255, 0.04);
        }

        .verified-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          padding: 0.4rem 0.8rem;
          border-radius: 50px;
          font-family: var(--font-sans);
          font-size: 0.7rem;
          color: var(--accent-emerald);
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        
        .verify-icon {
          animation: pulseIcon 2s infinite;
        }
        
        .cert-body {
          flex-grow: 1;
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
        }
        
        .cert-title {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          line-height: 1.2;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }
        
        .cert-issuer {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--text-secondary);
          display: block;
          margin-bottom: 1.25rem;
          font-weight: 500;
        }

        .cert-desc {
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .cert-tags-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.75rem;
        }

        .cert-tag-item {
          font-family: var(--font-sans);
          font-size: 0.7rem;
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          font-weight: 500;
        }
        
        .cert-meta {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
          margin-top: auto;
        }
        
        .meta-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
        }
        
        .meta-label {
          color: var(--text-tertiary);
        }
        
        .meta-val {
          color: var(--text-secondary);
          font-weight: 500;
        }
        .meta-val.code-font {
          font-family: monospace;
          letter-spacing: 0.05em;
        }
        
        /* Card Footer */
        .cert-footer {
          border-top: 1px solid var(--border-color);
          padding-top: 1.25rem;
        }
        
        .verify-credential-btn {
          width: 100%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: var(--text-primary);
          color: var(--bg-primary);
          padding: 0.75rem;
          border-radius: 8px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          transition: var(--transition-smooth);
        }
        
        .verify-credential-btn:hover {
          background: transparent;
          color: var(--text-primary);
          box-shadow: 0 0 0 1px var(--text-primary);
        }

        @keyframes pulseIcon {
          0% { opacity: 0.7; }
          50% { opacity: 1; }
          100% { opacity: 0.7; }
        }

        @media (max-width: 1024px) {
          .certifications-grid {
            grid-template-columns: repeat(2, 1fr);
            max-width: 800px;
          }
        }

        @media (max-width: 768px) {
          .certifications-grid {
            grid-template-columns: 1fr;
            max-width: 500px;
          }
          .cert-card {
            min-height: auto;
          }
        }
      `}</style>
    </section>
  );
};

export default Certifications;
