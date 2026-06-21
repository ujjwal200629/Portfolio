import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';
import MagneticButton from './MagneticButton';
import { Mail, Download, Send, Check } from 'lucide-react';
import { Linkedin, Github } from './BrandIcons';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '', botcheck: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert('Please fill out all required fields.');
      return;
    }

    if (formState.botcheck) {
      // Fail silently for bots
      setSubmitSuccess(true);
      setFormState({ name: '', email: '', subject: '', message: '', botcheck: '' });
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    console.log("Key Loaded:", !!import.meta.env.VITE_WEB3FORMS_ACCESS_KEY);
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      console.error("Web3Forms access key not found in env variables.");
      setIsSubmitting(false);
      setSubmitError("Web3Forms access key is missing.");
      return;
    }

    const payload = {
      access_key: accessKey,
      name: formState.name,
      email: formState.email,
      subject: formState.subject || 'New Portfolio Inquiry',
      message: formState.message,
      from_name: 'Portfolio Website',
      source: 'Portfolio Website',
      submitted_at: new Date().toLocaleString()
    };

    console.log("Request payload:", payload);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      console.log("Response status:", response.status);
      const data = await response.json();
      console.log("Response body:", data);

      if (response.status === 200 && data.success) {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormState({ name: '', email: '', subject: '', message: '', botcheck: '' });
        setTimeout(() => setSubmitSuccess(false), 5000);
      } else {
        throw new Error(data.message || 'Submission failed with status ' + response.status);
      }
    } catch (err) {
      console.error('Error submitting form:', err.message);
      setIsSubmitting(false);
      setSubmitError(err.message || 'Network error occurred.');
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-subtitle">08 / Inquiry</span>
            <h2 className="section-title">Initiate <span>Contact</span></h2>
          </div>
        </ScrollReveal>

        <div className="contact-grid">
          {/* Information & Links */}
          <div className="contact-info">
            <ScrollReveal className="reveal-delay-1">
              <h3 className="info-title">Let's discuss serious projects.</h3>
              <p className="info-desc">
                If you are looking to build AI-driven automation pipelines, scale backend solutions, or model database structures, get in touch. I am open to interesting projects and developer contracts.
              </p>
            </ScrollReveal>

            <ScrollReveal className="reveal-delay-2">
              <div className="contact-details">
                <a href="mailto:ujjwaldwivedi4450@gmail.com" className="detail-item interactive-item">
                  <div className="detail-icon"><Mail size={16} /></div>
                  <div className="detail-meta">
                    <span className="detail-label">Email</span>
                    <span className="detail-val">ujjwaldwivedi4450@gmail.com</span>
                  </div>
                </a>
                
                <a href="https://linkedin.com/in/ujjwal-dwivedi4450" target="_blank" rel="noreferrer" className="detail-item interactive-item">
                  <div className="detail-icon"><Linkedin size={16} /></div>
                  <div className="detail-meta">
                    <span className="detail-label">LinkedIn</span>
                    <span className="detail-val">linkedin.com/in/ujjwal-dwivedi4450</span>
                  </div>
                </a>

                <a href="https://github.com/ujjwal200629" target="_blank" rel="noreferrer" className="detail-item interactive-item">
                  <div className="detail-icon"><Github size={16} /></div>
                  <div className="detail-meta">
                    <span className="detail-label">GitHub</span>
                    <span className="detail-val">github.com/ujjwal200629</span>
                  </div>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal className="reveal-delay-3">
              <div className="resume-download-block">
                <p className="resume-label">Need a technical brief offline?</p>
                <a
                  href="/resume.pdf"
                  download="Ujjwal_Dwivedi_Resume.pdf"
                  className="btn btn-secondary resume-btn interactive-item"
                >
                  Download Résumé <Download size={14} />
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Form Element */}
          <div className="contact-form-wrapper">
            <ScrollReveal className="reveal-delay-2">
              <div className="glass-card contact-card">
                {submitSuccess ? (
                  <div className="success-overlay">
                    <div className="success-icon-circle">
                      <Check size={32} />
                    </div>
                    <h4 className="success-title">Message Transmitted</h4>
                    <p className="success-desc">
                      Thank you! Your message has been sent successfully.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="contact-form">
                    {/* Honeypot Spam Protection */}
                    <input
                      type="checkbox"
                      name="botcheck"
                      className="hidden"
                      style={{ display: 'none' }}
                      checked={!!formState.botcheck}
                      onChange={(e) => setFormState(prev => ({ ...prev, botcheck: e.target.checked }))}
                    />

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="name">Full Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formState.name}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          required
                          className="form-input"
                        />
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="email">Email Address *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formState.email}
                          onChange={handleInputChange}
                          placeholder="john@example.com"
                          required
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formState.subject}
                        onChange={handleInputChange}
                        placeholder="Project Architecture, Consultation Request..."
                        className="form-input"
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message">Message Details *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formState.message}
                        onChange={handleInputChange}
                        placeholder="Describe your architecture requirements, timelines, and scale expectations..."
                        required
                        rows="5"
                        className="form-textarea"
                      ></textarea>
                    </div>

                    {submitError && (
                      <div className="error-message-box" style={{
                        color: '#ef4444',
                        background: 'rgba(239, 68, 68, 0.08)',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        padding: '1.05rem',
                        borderRadius: '8px',
                        fontSize: '0.85rem',
                        fontFamily: 'var(--font-sans)',
                        textAlign: 'center',
                        fontWeight: '500'
                      }}>
                        {submitError}
                      </div>
                    )}

                    <MagneticButton
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary form-submit-btn interactive-item"
                    >
                      {isSubmitting ? (
                        <>Sending...</>
                      ) : (
                        <>Send Inquiry <Send size={14} /></>
                      )}
                    </MagneticButton>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: var(--bg-primary);
        }
        .contact-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 4rem;
          align-items: center;
        }
        
        .info-title {
          font-size: 2.25rem;
          line-height: 1.15;
          margin-bottom: 1.5rem;
          color: var(--text-primary);
        }
        .info-desc {
          font-size: 1.05rem;
          line-height: 1.6;
          margin-bottom: 2.5rem;
        }
        
        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .detail-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          transition: var(--transition-smooth);
        }
        .detail-item:hover {
          border-color: var(--accent-gold);
          transform: translateX(5px);
        }
        .detail-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: var(--bg-tertiary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-gold);
        }
        .detail-meta {
          display: flex;
          flex-direction: column;
        }
        .detail-label {
          font-family: var(--font-sans);
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-tertiary);
        }
        .detail-val {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-primary);
        }
        
        .resume-download-block {
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
        }
        .resume-label {
          font-family: var(--font-sans);
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
        }
        .resume-btn {
          display: inline-flex;
          padding: 0.75rem 1.75rem;
        }
        
        /* Glassmorphic Form Card */
        .contact-card {
          padding: 3rem;
          position: relative;
        }
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        .form-row {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-group label {
          font-family: var(--font-sans);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-secondary);
        }
        .form-input, .form-textarea {
          background: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 1rem;
          font-family: var(--font-sans);
          font-size: 0.9rem;
          color: var(--text-primary);
          transition: var(--transition-fast);
          width: 100%;
        }
        .form-input:focus, .form-textarea:focus {
          outline: none;
          border-color: var(--accent-gold);
          box-shadow: 0 0 10px var(--accent-glow);
        }
        .form-submit-btn {
          width: 100%;
          margin-top: 0.5rem;
        }
        
        /* Success screen */
        .success-overlay {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 380px;
          animation: fadeIn 0.5s ease forwards;
        }
        .success-icon-circle {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          background: rgba(16, 185, 129, 0.1);
          border: 1px solid var(--accent-emerald);
          color: var(--accent-emerald);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }
        .success-title {
          font-family: var(--font-serif);
          font-size: 1.75rem;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
        }
        .success-desc {
          font-size: 0.9rem;
          line-height: 1.6;
          color: var(--text-secondary);
          max-width: 320px;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 991px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 4rem;
          }
        }
        @media (max-width: 600px) {
          .form-row {
            grid-template-columns: 1fr;
          }
          .contact-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
