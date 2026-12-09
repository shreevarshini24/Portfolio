import { useState } from 'react';
import {
  Mail,
  Send,
  Github,
  Linkedin,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { SOCIAL_CONFIG, PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string, mailtoHref?: string }
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();
    const subject = formData.subject.trim();
    const message = formData.message.trim();

    if (!name || name.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!subject || subject.length < 3) {
      nextErrors.subject = 'Please provide a brief subject (at least 3 characters).';
    }
    if (!message || message.length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        type: 'error',
        message: 'Please fix the highlighted fields before continuing.',
      });
      return;
    }

    const encodedSubject = encodeURIComponent(formData.subject.trim());
    const encodedBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    const mailtoHref = `mailto:${SOCIAL_CONFIG.email}?subject=${encodedSubject}&body=${encodedBody}`;

    setErrors({});
    setStatus({
      type: 'success',
      message:
        'Your message passed validation! Because this portfolio runs as a static frontend without a backend email server, click below to open your email app with your message pre-filled.',
      mailtoHref,
    });
  };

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

          <form className="glass-card contact__form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Internship inquiry, project collaboration, etc."
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <span className="form-error">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <span className="form-error">{errors.message}</span>}
            </div>

            {status && (
              <div
                className={`form-status ${
                  status.type === 'success' ? 'form-status--success' : 'form-status--error'
                }`}
                role="status"
              >
                {status.type === 'success' ? (
                  <CheckCircle2 size={18} aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} aria-hidden="true" />
                )}
                <div className="form-status__content">
                  <p>{status.message}</p>
                  {status.mailtoHref && (
                    <a
                      href={status.mailtoHref}
                      className="btn btn--sm btn--primary form-status__mailto"
                    >
                      <ExternalLink size={14} aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  )}
                </div>
              </div>
            )}

            <button type="submit" className="btn btn--primary contact__submit">
              <Send size={17} aria-hidden="true" />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
