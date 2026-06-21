import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Calendar, Briefcase, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'AI Automation Engineer & Freelancer',
      company: 'Independent Client Contracts',
      period: '2024 - Present',
      icon: <Briefcase size={16} />,
      achievements: [
        'Built and deployed CRM Document Automation Systems, automating paperwork compilation and data sync workflows.',
        'Created Bulk Email Senders with workflow queues and campaign analytics trackers for client campaigns.',
        'Programmed automated data models and Streamlit sales visualizers with Pandas, NumPy, and databases.'
      ]
    },
    {
      role: 'Bachelor of Computer Applications (AR/VR)',
      company: 'Chandigarh University',
      period: '2023 - 2026',
      icon: <Award size={16} />,
      achievements: [
        'Specializing in programming algorithms, database designs, software engineering, and AR/VR technologies.',
        'Created custom workflow optimization platforms (Assignment Solution Platform) as research and study tools.',
        'Maintained excellent academic progress while developing production-level coding workflows.'
      ]
    },
    {
      role: 'Hackathon Competitor & Winner',
      company: 'Technical Tournaments',
      period: '2023 - 2025',
      icon: <Award size={16} />,
      achievements: [
        'Ideathon Winner: Awarded first place for designing innovative workflow and business automations.',
        'Galaxy Gambit Winner: Won first prize in a technical programming tournament.',
        'Zero to One Hackathon: Participated and built a software mockup in a competitive 36-hour coding sprint.'
      ]
    }
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">04 / Journey</span>
            <h2 className="section-title">Professional <span>Timeline</span></h2>
          </div>
        </ScrollReveal>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          
          <div className="timeline-items">
            {experiences.map((exp, idx) => (
              <div key={idx} className="timeline-item">
                {/* Timeline node */}
                <div className="timeline-node">
                  {exp.icon}
                </div>

                {/* Timeline content card */}
                <ScrollReveal className={`timeline-content-wrapper reveal-delay-${idx + 1}`}>
                  <div className="glass-card timeline-card interactive-item">
                    <div className="timeline-header">
                      <div>
                        <h4 className="timeline-role">{exp.role}</h4>
                        <span className="timeline-company">{exp.company}</span>
                      </div>
                      <div className="timeline-period-badge">
                        <Calendar size={12} />
                        <span>{exp.period}</span>
                      </div>
                    </div>
                    
                    <ul className="timeline-achievements">
                      {exp.achievements.map((ach, aIdx) => (
                        <li key={aIdx} className="achievement-li">
                          <span className="achievement-bullet">•</span>
                          <span className="achievement-text">{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .experience-section {
          background-color: var(--bg-primary);
        }
        
        .timeline-container {
          position: relative;
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem 0;
        }
        
        /* Timeline track line */
        .timeline-line {
          position: absolute;
          left: 30px;
          top: 0;
          height: 100%;
          width: 1px;
          background: linear-gradient(180deg, var(--accent-gold) 0%, var(--border-color) 80%, transparent 100%);
        }
        
        .timeline-items {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }
        
        .timeline-item {
          position: relative;
          padding-left: 80px;
        }
        
        /* Node circle */
        .timeline-node {
          position: absolute;
          left: 15px;
          top: 15px;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-secondary);
          border: 1px solid var(--accent-gold);
          color: var(--accent-gold);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          box-shadow: 0 0 15px rgba(212, 175, 55, 0.2);
        }
        
        /* Card wrapper */
        .timeline-content-wrapper {
          width: 100%;
        }
        
        .timeline-card {
          padding: 2.25rem;
        }
        
        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        
        .timeline-role {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          color: var(--text-primary);
          line-height: 1.2;
        }
        
        .timeline-company {
          font-family: var(--font-sans);
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--accent-silver);
          display: block;
          margin-top: 0.25rem;
        }
        
        .timeline-period-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          padding: 0.4rem 0.8rem;
          border-radius: 50px;
          font-family: var(--font-sans);
          font-size: 0.75rem;
          color: var(--text-secondary);
          font-weight: 500;
        }
        
        .timeline-achievements {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        
        .achievement-li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
        }
        
        .achievement-bullet {
          color: var(--accent-gold);
          font-weight: bold;
          line-height: 1.4;
        }
        
        .achievement-text {
          font-size: 0.9rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .timeline-line {
            left: 20px;
          }
          .timeline-node {
            left: 5px;
          }
          .timeline-item {
            padding-left: 50px;
          }
          .timeline-card {
            padding: 1.5rem;
          }
          .timeline-role {
            font-size: 1.25rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
