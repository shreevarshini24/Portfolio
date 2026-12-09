import { Github, Linkedin, ExternalLink, FolderCode, Sparkles, ArrowUpRight } from 'lucide-react';
import { SOCIAL_CONFIG, PERSONAL_INFO, GITHUB_REPOS } from '../data/portfolioData';

export default function SocialProfiles() {
  return (
    <section id="profiles" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">
            <Sparkles size={14} aria-hidden="true" />
            Professional Profiles
          </span>
          <h2 className="section__title">
            GitHub &amp; <span className="gradient-text">LinkedIn</span>
          </h2>
          <p className="section__subtitle">
            Explore my code repositories, technical projects, and professional journey.
          </p>
        </div>

        <div className="profiles__grid">
          {/* GitHub Profile Card */}
          <article className="glass-card profile-card profile-card--github">
            <div className="profile-card__header">
              <div className="profile-card__brand">
                <a
                  href={SOCIAL_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-card__icon profile-card__icon--github"
                  aria-label="Open GitHub Profile"
                >
                  <Github size={26} />
                </a>
                <div>
                  <span className="profile-card__platform">GitHub</span>
                  <h3 className="profile-card__handle">@{SOCIAL_CONFIG.githubUsername}</h3>
                </div>
              </div>

              <a
                href={SOCIAL_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm btn--primary"
              >
                <span>Visit GitHub</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>

            <p className="profile-card__bio">
              Building projects in AI &amp; Machine Learning, Python, React.js, and Java Spring
              Boot. Check out my repositories and ongoing software engineering work.
            </p>

            <div className="repos-list">
              <div className="repos-list__header">
                <FolderCode size={16} className="text-purple" aria-hidden="true" />
                <span>Featured Repositories</span>
              </div>

              {GITHUB_REPOS.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-item"
                >
                  <div className="repo-item__top">
                    <span className="repo-item__name">{repo.name}</span>
                    <ArrowUpRight size={15} className="repo-item__arrow" aria-hidden="true" />
                  </div>
                  <p className="repo-item__desc">{repo.description}</p>
                  <span className="repo-item__lang">{repo.language}</span>
                </a>
              ))}
            </div>
          </article>

          {/* LinkedIn Profile Card */}
          <article className="glass-card profile-card profile-card--linkedin">
            <div className="profile-card__header">
              <div className="profile-card__brand">
                <a
                  href={SOCIAL_CONFIG.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-card__icon profile-card__icon--linkedin"
                  aria-label="Open LinkedIn Profile"
                >
                  <Linkedin size={26} />
                </a>
                <div>
                  <span className="profile-card__platform">LinkedIn</span>
                  <h3 className="profile-card__handle">{PERSONAL_INFO.name}</h3>
                </div>
              </div>

              <a
                href={SOCIAL_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm btn--primary"
              >
                <span>Connect</span>
                <ExternalLink size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="linkedin-summary">
              <div className="linkedin-summary__identity">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  className="linkedin-summary__avatar"
                  loading="lazy"
                />
                <div>
                  <h4>{PERSONAL_INFO.name}</h4>
                  <p>{PERSONAL_INFO.role}</p>
                  <span>
                    {PERSONAL_INFO.college} • {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>

              <div className="linkedin-summary__highlights">
                <div className="linkedin-pill">AI &amp; Machine Learning</div>
                <div className="linkedin-pill">Full-Stack Web Development</div>
                <div className="linkedin-pill">Python • C • Java • React.js</div>
                <div className="linkedin-pill">AIVORA&apos;2K26 1st Place</div>
              </div>

              <p className="profile-card__bio">
                Connect with me on LinkedIn for collaboration, hackathon teams, technical
                discussions, and software engineering internship or placement opportunities.
              </p>

              <a
                href={SOCIAL_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline linkedin-summary__full-btn"
              >
                <Linkedin size={18} aria-hidden="true" />
                <span>View Full LinkedIn Profile</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
