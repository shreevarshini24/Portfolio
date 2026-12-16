import { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Copy, Check } from 'lucide-react';
import { SOCIAL_CONFIG, PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_CONFIG.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">
            <Mail size={14} aria-hidden="true" />
            Get In Touch
          </span>
          <h2 className="section__title">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="section__subtitle">
            Have an internship opportunity, project collaboration, or question? Feel free to reach
            out.
          </p>
        </div>

        <div className="contact__grid">
          <aside className="glass-card contact__info">
            <h3 className="contact__info-title">Contact Details</h3>
            <p className="contact__info-text">
              I am actively learning, building projects, and looking forward to software
              development opportunities.
            </p>

            <div className="contact__details-list">
              <div className="contact__detail-item">
                <div className="contact__detail-icon" aria-hidden="true">
                  <Mail size={18} />
                </div>
                <div className="contact__detail-body">
                  <span>Email</span>
                  <div className="contact__email-row">
                    <a href={`mailto:${SOCIAL_CONFIG.email}`} className="contact__link">
                      {SOCIAL_CONFIG.email}
                    </a>
                    <button
                      type="button"
                      className="contact__copy-btn"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                    >
                      {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                  {SOCIAL_CONFIG.isEmailPlaceholder && (
                    <small className="contact__placeholder-note">
                      Configurable in <code>src/data/portfolioData.js</code>
                    </small>
                  )}
                </div>
              </div>

              <div className="contact__detail-item">
                <div className="contact__detail-icon" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div className="contact__detail-body">
                  <span>Location</span>
                  <strong>{PERSONAL_INFO.location}</strong>
                </div>
              </div>
            </div>

            <div className="contact__socials">
              <span className="contact__socials-label">Find me on</span>
              <div className="contact__social-links">
                <a
                  href={SOCIAL_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--sm btn--outline"
                >
                  <Github size={16} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={SOCIAL_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--sm btn--outline"
                >
                  <Linkedin size={16} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
