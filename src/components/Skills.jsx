import { useState } from 'react';
import { Code2, Globe, Database, Wrench, Layers } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  Globe,
  Database,
  Wrench,
};

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">
            <Layers size={14} aria-hidden="true" />
            Technical Skills
          </span>
          <h2 className="section__title">
            Tools &amp; <span className="gradient-text">Technologies</span>
          </h2>
          <p className="section__subtitle">
            Core programming languages, modern web frameworks, databases, and developer tools I work
            with.
          </p>
        </div>

        <div className="skills__filters" role="tablist" aria-label="Filter skills by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            className={`filter-pill ${selectedCategory === 'all' ? 'filter-pill--active' : ''}`}
            onClick={() => setSelectedCategory('all')}
          >
            All Skills
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category.id}
              className={`filter-pill ${
                selectedCategory === category.id ? 'filter-pill--active' : ''
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="skills__grid">
          {visibleCategories.map((category) => {
            const IconComponent = ICON_MAP[category.iconName] || Code2;
            return (
              <article key={category.id} className="glass-card skill-card">
                <header className="skill-card__header">
                  <div className="skill-card__icon" aria-hidden="true">
                    <IconComponent size={22} />
                  </div>
                  <div>
                    <h3 className="skill-card__title">{category.title}</h3>
                    <span className="skill-card__count">{category.skills.length} Technologies</span>
                  </div>
                </header>

                <div className="skill-card__list">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="skill-item">
                      <div className="skill-item__top">
                        <div className="skill-item__name-group">
                          <span className="skill-item__name">{skill.name}</span>
                          <span className="skill-item__tag">{skill.tag}</span>
                        </div>
                        <span className="skill-item__percent">{skill.level}%</span>
                      </div>
                      <div
                        className="skill-item__bar"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency ${skill.level} percent`}
                      >
                        <div
                          className="skill-item__fill"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
