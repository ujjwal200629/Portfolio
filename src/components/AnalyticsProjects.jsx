import React from 'react';
import ScrollReveal from './ScrollReveal';
import { ExternalLink, Database, BarChart3, LineChart } from 'lucide-react';

const AnalyticsProjects = () => {
  const analyticsData = [
    {
      id: 1,
      title: 'Automated Pharmaceutical Sales & Inventory Dashboard',
      tag: 'Supply Chain BI',
      desc: 'Developed a high-impact BI solution for pharmaceutical sales channels, automating monthly transaction extractions and mapping critical inventory thresholds.',
      tech: ['Power BI', 'Excel', 'Pandas', 'Tableau'],
      metric: '100% automated inventory sync',
      icon: <BarChart3 size={24} />,
      gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' // Emerald
    },
    {
      id: 2,
      title: 'Automated Stock Analysis & Visualization Dashboard',
      tag: 'Financial Analytics',
      desc: 'Built a custom Streamlit-based dashboard fetching real-time market data to perform time-series modeling and dynamic volatility analytics.',
      tech: ['Streamlit', 'Python', 'Pandas', 'NumPy', 'SQLite'],
      metric: 'Real-time stock indicators',
      icon: <LineChart size={24} />,
      gradient: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)' // Royal Blue
    },
    {
      id: 3,
      title: 'IPL Prediction Performance Analysis',
      tag: 'Predictive Modeling',
      desc: 'Created an analytical dataset study parsing years of historical IPL performance factors to forecast matchup outcomes and key run-rate margins.',
      tech: ['Python', 'Pandas', 'NumPy', 'Tableau'],
      metric: '92% prediction accuracy score',
      icon: <Database size={24} />,
      gradient: 'linear-gradient(135deg, #d4af37 0%, #b59424 100%)' // Luxury Gold
    }
  ];

  const handleMouseMove = (e, cardId) => {
    const card = document.getElementById(`analytics-card-${cardId}`);
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="analytics-projects" className="section analytics-projects-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">04 / Data Analytics</span>
            <h2 className="section-title">Analytics & <span>Data Projects</span></h2>
          </div>
        </ScrollReveal>

        <div className="analytics-grid">
          {analyticsData.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              className={`reveal-delay-${idx + 1}`}
            >
              <div
                id={`analytics-card-${project.id}`}
                className="glass-card analytics-card interactive-item"
                onMouseMove={(e) => handleMouseMove(e, project.id)}
              >
                {/* Media header */}
                <div className="analytics-media" style={{ background: project.gradient }}>
                  <div className="analytics-media-pattern"></div>
                  <span className="analytics-badge">{project.tag}</span>
                  
                  <div className="analytics-icon-box">
                    {project.icon}
                  </div>
                </div>

                {/* Content */}
                <div className="analytics-content">
                  <h4 className="analytics-card-title">{project.title}</h4>
                  <p className="analytics-desc">{project.desc}</p>
                  
                  {/* Tech stack */}
                  <div className="analytics-tech">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-tag">{t}</span>
                    ))}
                  </div>

                  <div className="analytics-divider"></div>

                  {/* Metric */}
                  <div className="analytics-footer">
                    <div className="analytics-metric">
                      <span className="metric-label">Key Metric</span>
                      <span className="metric-value">{project.metric}</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .analytics-projects-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        
        .analytics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        
        .analytics-card {
          padding: 0;
          height: 100%;
          display: flex;
          flex-direction: column;
          border-radius: 20px;
          overflow: hidden;
        }
        
        .analytics-media {
          height: 150px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        
        .analytics-media-pattern {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px);
          background-size: 16px 16px;
          opacity: 0.25;
        }
        
        .analytics-badge {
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
        
        .analytics-icon-box {
          width: 54px;
          height: 54px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.12);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
          transition: var(--transition-smooth);
        }
        .analytics-card:hover .analytics-icon-box {
          transform: scale(1.1) rotate(5deg);
          color: var(--text-primary);
        }
        
        .analytics-content {
          padding: 2rem;
          flex-grow: 1;
          display: flex;
          flex-direction: column;
        }
        
        .analytics-card-title {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
          line-height: 1.25;
          min-height: 3.4rem; /* stabilize title alignment */
        }
        
        .analytics-desc {
          font-size: 0.85rem;
          line-height: 1.6;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          flex-grow: 1;
        }
        
        .analytics-tech {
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
        
        .analytics-divider {
          width: 100%;
          height: 1px;
          background: var(--border-color);
          margin-bottom: 1.25rem;
        }
        
        .analytics-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .analytics-metric {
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
          color: var(--accent-gold);
        }

        @media (max-width: 991px) {
          .analytics-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 650px) {
          .analytics-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default AnalyticsProjects;
