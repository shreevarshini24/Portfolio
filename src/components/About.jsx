import { User, GraduationCap, MapPin, Target, Sparkles, MessageSquare } from 'lucide-react';
import { ABOUT_DATA, PERSONAL_INFO } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">
            <User size={14} aria-hidden="true" />
            About Me
          </span>
          <h2 className="section__title">
            Driven by <span className="gradient-text">AI, Code &amp; Curiosity</span>
          </h2>
          <p className="section__subtitle">{ABOUT_DATA.headline}</p>
        </div>

        <div className="about__grid">
          <article className="glass-card about__story">
            <div className="about__story-header">
              <div className="about__avatar-pill">
                <GraduationCap size={18} aria-hidden="true" />
                <span>{PERSONAL_INFO.college}</span>
              </div>
              <div className="about__avatar-pill">
                <MapPin size={16} aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>

            <div className="about__paragraphs">
              {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="about__goal-banner">
              <Target size={20} className="text-pink" aria-hidden="true" />
              <div>
                <strong>Career Objective:</strong>{' '}
                <span>
                  To secure a software engineering placement at a reputed company, contribute to
                  impactful products, and grow continuously as a full-stack and AI developer.
                </span>
              </div>
            </div>
          </article>

          <div className="about__highlights">
            {ABOUT_DATA.highlights.map((item) => (
              <div key={item.label} className="glass-card about__highlight-card">
                <span className="about__highlight-label">{item.label}</span>
                <strong className="about__highlight-value">{item.value}</strong>
              </div>
            ))}

            <div className="glass-card about__focus-card">
              <div className="about__focus-item">
                <Sparkles size={18} className="text-purple" aria-hidden="true" />
                <div>
                  <h3>AI, ML &amp; Full-Stack Focus</h3>
                  <p>
                    Exploring intelligent systems with Python alongside responsive React.js and
                    Spring Boot web applications.
                  </p>
                </div>
              </div>
              <div className="about__focus-item">
                <MessageSquare size={18} className="text-pink" aria-hidden="true" />
                <div>
                  <h3>Strong Communication &amp; Foundations</h3>
                  <p>
                    Grounded in C and Python fundamentals, collaborative teamwork, and clear
                    technical communication.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
