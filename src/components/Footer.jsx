import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_CONFIG } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <strong className="footer__name">{PERSONAL_INFO.name}</strong>
          <p className="footer__tagline">Designed &amp; Developed with ❤️</p>
        </div>

        <div className="footer__socials">
          <a
            href={SOCIAL_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <Github size={19} />
          </a>
          <a
            href={SOCIAL_CONFIG.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon-btn"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <Linkedin size={19} />
          </a>
          <button
            type="button"
            className="social-icon-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp size={19} />
          </button>
        </div>

        <p className="footer__copyright">
          &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
