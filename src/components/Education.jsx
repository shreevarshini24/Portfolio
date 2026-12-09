import { GraduationCap, Calendar, Award } from 'lucide-react';
import { EDUCATION_DATA } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">
            <GraduationCap size={14} aria-hidden="true" />
            Education
          </span>
          <h2 className="section__title">
            Academic <span className="gradient-text">Journey</span>
          </h2>
          <p className="section__subtitle">
            Consistent academic performance building towards specialized AI &amp; Machine Learning
            engineering.
          </p>
        </div>

        <div className="timeline">
          <div className="timeline__line" aria-hidden="true" />

          {EDUCATION_DATA.map((item) => (
            <article key={item.id} className="timeline__item">
              <div
                className={`timeline__dot ${item.current ? 'timeline__dot--active' : ''}`}
                aria-hidden="true"
              >
                <GraduationCap size={16} />
              </div>

              <div className="glass-card timeline__card">
                <div className="timeline__top">
                  <span className="timeline__period">
                    <Calendar size={14} aria-hidden="true" />
                    {item.period}
                  </span>
                  <span className="timeline__score">
                    <Award size={14} aria-hidden="true" />
                    {item.score}
                  </span>
                </div>

                <h3 className="timeline__institution">{item.institution}</h3>
                <p className="timeline__degree">{item.degree}</p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="timeline__highlights">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
