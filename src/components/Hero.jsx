import { useEffect, useState } from 'react';
import {
  Download,
  Mail,
  Github,
  Linkedin,
  MapPin,
  GraduationCap,
  Sparkles,
  ArrowDown,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_CONFIG } from '../data/portfolioData';

export default function Hero() {
  const roles = PERSONAL_INFO.animatedRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timeoutId;

    if (!isDeleting && displayedText.length < currentRole.length) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      }, 70);
    } else if (!isDeleting && displayedText.length === currentRole.length) {
      timeoutId = setTimeout(() => {
        setIsDeleting(true);
      }, 1700);
    } else if (isDeleting && displayedText.length > 0) {
      timeoutId = setTimeout(() => {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      }, 40);
    } else if (isDeleting && displayedText.length === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      {/* Ambient gradient orbs & subtle grid */}
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__orb hero__orb--purple" />
        <div className="hero__orb hero__orb--pink" />
        <div className="hero__grid" />
      </div>

      <div className="container hero__container">
        <div className="hero__content">
          <div className="hero__badge">
            <Sparkles size={14} aria-hidden="true" />
            <span>{PERSONAL_INFO.availabilityStatus}</span>
          </div>

          <p className="hero__eyebrow">
            {PERSONAL_INFO.year} • {PERSONAL_INFO.role}
          </p>

          <h1 className="hero__title">
            Hi, I&apos;m{' '}
            <span className="gradient-text">{PERSONAL_INFO.name}</span>
          </h1>

          <div className="hero__role-wrapper" aria-live="polite">
            <span className="hero__role-label">
              AI &amp; ML Student | Python Developer | Web Developer
            </span>
            <div className="hero__typewriter">
              <span className="hero__typewriter-prefix">&gt;_</span>
              <span className="hero__typewriter-text">{displayedText}</span>
              <span className="hero__cursor" aria-hidden="true">|</span>
            </div>
          </div>

          <p className="hero__intro">{PERSONAL_INFO.intro}</p>

          <div className="hero__meta">
            <span className="hero__meta-item">
              <GraduationCap size={16} aria-hidden="true" />
              {PERSONAL_INFO.college}
            </span>
            <span className="hero__meta-item">
              <MapPin size={16} aria-hidden="true" />
              {PERSONAL_INFO.location}
            </span>
          </div>

          <div className="hero__actions">
            <a
              href={SOCIAL_CONFIG.resumeUrl}
              download="Shree_Varshini_Lakshmanan_Resume.pdf"
              className="btn btn--primary"
            >
              <Download size={18} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              className="btn btn--outline"
              onClick={() => scrollToSection('contact')}
            >
              <Mail size={18} aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="hero__socials">
            <span className="hero__socials-label">Connect:</span>
            <a
              href={SOCIAL_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={20} />
            </a>
            <a
              href={SOCIAL_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__photo-frame">
            <div className="hero__photo-ring" aria-hidden="true" />
            <div className="hero__photo-glow" aria-hidden="true" />
            <img
              src={PERSONAL_INFO.profileImage}
              alt={`${PERSONAL_INFO.name} - ${PERSONAL_INFO.role}`}
              className="hero__photo"
              loading="eager"
            />
          </div>

          <div className="hero__floating-card hero__floating-card--top glass-card">
            <span className="hero__floating-dot" aria-hidden="true" />
            <div>
              <strong>B.E. CSE (AI &amp; ML)</strong>
              <span>2nd Year Student</span>
            </div>
          </div>

          <div className="hero__floating-card hero__floating-card--bottom glass-card">
            <Sparkles size={16} className="text-pink" aria-hidden="true" />
            <div>
              <strong>1st Place Winner</strong>
              <span>AIVORA&apos;2K26 Future Forge</span>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="hero__scroll-down"
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to About section"
      >
        <ArrowDown size={18} />
      </button>
    </section>
  );
}
