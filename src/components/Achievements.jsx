import { Trophy, Sparkles, Award } from 'lucide-react';
import { ACHIEVEMENTS_DATA } from '../data/portfolioData';

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">
            <Trophy size={14} aria-hidden="true" />
            Achievements
          </span>
          <h2 className="section__title">
            Honors &amp; <span className="gradient-text">Recognition</span>
          </h2>
          <p className="section__subtitle">
            Milestones celebrating innovation, technical problem-solving, and competitive impact.
          </p>
        </div>

        <div className="achievements__grid">
          {ACHIEVEMENTS_DATA.map((item) => (
            <article key={item.id} className="glass-card achievement-card">
              <div className="achievement-card__glow" aria-hidden="true" />

              <div className="achievement-card__icon-wrap" aria-hidden="true">
                <Trophy size={32} />
              </div>

              <div className="achievement-card__content">
                <div className="achievement-card__badges">
                  <span className="achievement-badge achievement-badge--gold">
                    <Award size={14} aria-hidden="true" />
                    {item.rank}
                  </span>
                  <span className="achievement-badge achievement-badge--subtle">
                    <Sparkles size={13} aria-hidden="true" />
                    {item.badge}
                  </span>
                  <span className="achievement-card__category">{item.category}</span>
                </div>

                <h3 className="achievement-card__title">
                  {item.rank} – {item.title}
                </h3>
                <p className="achievement-card__description">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
