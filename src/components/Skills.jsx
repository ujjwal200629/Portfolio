import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import { Terminal, Database, Code2, BrainCircuit, BarChart3, Settings } from 'lucide-react';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Fields' },
    { id: 'languages', label: 'Software Dev', icon: <Code2 size={16} /> },
    { id: 'backend', label: 'Backend', icon: <Terminal size={16} /> },
    { id: 'analytics', label: 'Data Analytics', icon: <BarChart3 size={16} /> },
    { id: 'databases', label: 'Databases', icon: <Database size={16} /> },
    { id: 'tools', label: 'Tools', icon: <Settings size={16} /> }
  ];

  const skillsData = [
    // Languages
    { name: 'Python', category: 'languages', level: 95, desc: 'Primary language for automation scripts, AI connectors, and backend services.' },
    { name: 'JavaScript', category: 'languages', level: 88, desc: 'ES6+ features, DOM manipulation, asynchronous loops, and React.' },
    { name: 'SQL', category: 'languages', level: 90, desc: 'Writing structured queries, table joins, indexes, and database manipulation.' },
    { name: 'C++', category: 'languages', level: 82, desc: 'Object-oriented programming, data structures, and memory management basics.' },

    // Backend
    { name: 'FastAPI', category: 'backend', level: 92, desc: 'Designing asynchronous REST API endpoints with high data validation accuracy.' },
    { name: 'REST APIs', category: 'backend', level: 90, desc: 'Standardized request/response systems, token validations, and endpoint mapping.' },
    { name: 'Database Design', category: 'backend', level: 88, desc: 'Developing relational schemas, primary/foreign key connections, and migrations.' },

    // Analytics
    { name: 'Power BI', category: 'analytics', level: 90, desc: 'Creating executive-level dashboards, interactive charts, and DAX calculations.' },
    { name: 'Excel', category: 'analytics', level: 85, desc: 'Analytical lookups, pivot tables, and automated data processing sheets.' },
    { name: 'Pandas', category: 'analytics', level: 92, desc: 'Data cleaning, formatting, column analysis, and dataset operations in Python.' },
    { name: 'NumPy', category: 'analytics', level: 88, desc: 'Array operations, numerical computations, and matrices calculations.' },
    { name: 'Tableau', category: 'analytics', level: 85, desc: 'Visual analytics, custom mapping, and dashboard storytelling.' },

    // Databases
    { name: 'MySQL', category: 'databases', level: 88, desc: 'Designing relational schemas, optimizing query indexing, and managing operations.' },
    { name: 'PostgreSQL', category: 'databases', level: 86, desc: 'Relational tables, schema layouts, and data integrity constraints.' },
    { name: 'SQLite', category: 'databases', level: 90, desc: 'Local testing databases, quick file-based storage, and lightweight mock models.' },

    // Tools
    { name: 'Git', category: 'tools', level: 90, desc: 'Version control workflows, committing code, and project branches management.' },
    { name: 'GitHub', category: 'tools', level: 92, desc: 'Collaborative development, pull requests, project hosting, and workflows.' },
    { name: 'Streamlit', category: 'tools', level: 90, desc: 'Building fast interactive web applications for data scripts and ML mockups.' },
    { name: 'VS Code', category: 'tools', level: 95, desc: 'Bespoke IDE setup, debug tools, plugin management, and workspace optimization.' }
  ];

  const filteredSkills = activeCategory === 'all'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeCategory);

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">02 / Expertise</span>
            <h2 className="section-title">Professional <span>Skill Ecosystem</span></h2>
          </div>
        </ScrollReveal>

        {/* Categories Tab Navigation */}
        <ScrollReveal className="reveal-delay-1">
          <div className="skills-tabs">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`skills-tab-btn interactive-item ${activeCategory === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.icon && <span className="tab-icon">{cat.icon}</span>}
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Skills Grid */}
        <div className="skills-grid">
          {filteredSkills.map((skill, index) => (
            <ScrollReveal
              key={skill.name}
              className="reveal-delay-1"
            >
              <div className="glass-card skill-card interactive-item">
                <div className="skill-info">
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-percent">{skill.level}%</span>
                </div>
                
                {/* Proficiency Meter */}
                <div className="proficiency-track">
                  <div
                    className="proficiency-bar"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                
                <p className="skill-desc">{skill.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <style>{`
        .skills-section {
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }
        .skills-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          margin-bottom: 3.5rem;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
        }
        .skills-tab-btn {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: var(--text-secondary);
          padding: 0.75rem 1.25rem;
          border-radius: 50px;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
          transition: var(--transition-fast);
        }
        .skills-tab-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
        }
        .skills-tab-btn.active {
          color: var(--bg-primary);
          background: var(--text-primary);
          border-color: var(--text-primary);
        }
        .tab-icon {
          display: flex;
          align-items: center;
        }
        
        /* Grid */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          min-height: 380px; /* stabilize layout on filter switch */
        }
        
        .skill-card {
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .skill-info {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
        }
        .skill-name {
          font-family: var(--font-serif);
          font-size: 1.25rem;
          color: var(--text-primary);
        }
        .skill-percent {
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--accent-gold);
        }
        
        /* Progress Bar style */
        .proficiency-track {
          width: 100%;
          height: 3px;
          background: var(--bg-tertiary);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 1rem;
        }
        .proficiency-bar {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-blue), var(--accent-gold));
          border-radius: 3px;
          transition: width 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .skill-desc {
          font-size: 0.8rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        @media (max-width: 991px) {
          .skills-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
          .skills-tabs {
            gap: 0.5rem;
          }
          .skills-tab-btn {
            font-size: 0.75rem;
            padding: 0.6rem 1rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;
