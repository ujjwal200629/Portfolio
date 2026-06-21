import React from 'react';
import ScrollReveal from './ScrollReveal';
import { Target, Compass, Award, ShieldCheck } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: <Target className="value-icon" size={24} />,
      title: 'Precision Execution',
      desc: 'Obsessing over detail, clean interfaces, and robust systems that achieve predictable, flawless operational results.'
    },
    {
      icon: <Compass className="value-icon" size={24} />,
      title: 'Cognitive Automation',
      desc: 'Deploying LLMs and intelligent workflow agents to orchestrate processes, reducing human labor and data latency.'
    },
    {
      icon: <ShieldCheck className="value-icon" size={24} />,
      title: 'Scale-First Architecture',
      desc: 'Architecting stateless backends, microservices, and load-balanced pipelines capable of serving millions of payloads.'
    },
    {
      icon: <Award className="value-icon" size={24} />,
      title: 'Consulting Excellence',
      desc: 'Serving as a strategic partner to align business objectives with enterprise-grade tech strategies and timelines.'
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">01 / Profile</span>
            <h2 className="section-title">Crafting Practical <span>Digital Solutions</span></h2>
          </div>
        </ScrollReveal>

        <div className="about-grid">
          <div className="about-bio">
            <ScrollReveal className="reveal-delay-1">
              <h3 className="bio-title">An Applied Approach to Software & Automation</h3>
            </ScrollReveal>
            <ScrollReveal className="reveal-delay-2">
              <p className="bio-text">
                I am a BCA (AR/VR) student and software developer with a strong interest in AI automation, business process optimization, and data analytics.
              </p>
            </ScrollReveal>
            <ScrollReveal className="reveal-delay-3">
              <p className="bio-text">
                My focus is on building practical software solutions that solve real-world business problems through automation, analytics, and intelligent workflows.
              </p>
            </ScrollReveal>
            <ScrollReveal className="reveal-delay-4">
              <p className="bio-text">
                I enjoy working on CRM systems, document automation platforms, analytics dashboards, and AI-powered applications that improve operational efficiency.
              </p>
            </ScrollReveal>
          </div>

          <div className="about-cards">
            {values.map((val, idx) => (
              <ScrollReveal
                key={idx}
                className={`reveal-delay-${idx + 1}`}
              >
                <div className="glass-card value-card interactive-item">
                  <div className="value-icon-wrapper">{val.icon}</div>
                  <h4 className="value-card-title">{val.title}</h4>
                  <p className="value-card-desc">{val.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          background-color: var(--bg-primary);
        }
        .about-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 4rem;
          align-items: flex-start;
        }
        .about-bio {
          position: sticky;
          top: 120px;
        }
        .bio-title {
          font-size: 2.25rem;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }
        .bio-text {
          font-size: 1.05rem;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        
        /* Strengths layout */
        .about-cards {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .value-card {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .value-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          background-color: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          color: var(--accent-gold);
        }
        .value-card-title {
          font-family: var(--font-serif);
          font-size: 1.35rem;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
        }
        .value-card-desc {
          font-size: 0.85rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        @media (max-width: 991px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .about-bio {
            position: relative;
            top: 0;
          }
          .about-cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .about-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
