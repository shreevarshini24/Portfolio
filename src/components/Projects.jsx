import { useState, useEffect } from 'react';
import { FolderGit2, Github, ExternalLink, CheckCircle2, X, Eye } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';

export default function Projects() {
  const [previewProject, setPreviewProject] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPreviewProject(null);
      }
    };
    if (previewProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewProject]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__tag">
            <FolderGit2 size={14} aria-hidden="true" />
            Featured Projects
          </span>
          <h2 className="section__title">
            Selected <span className="gradient-text">Works &amp; Builds</span>
          </h2>
          <p className="section__subtitle">
            Applications spanning AI-powered personal safety, healthcare technology, and full-stack
            Java web development.
          </p>
        </div>

        <div className="projects__grid">
          {PROJECTS_DATA.map((project, index) => (
            <article key={project.id} className="glass-card project-card">
              <div className="project-card__media">
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-card__image"
                  loading="lazy"
                />
                <span className="project-card__index">0{index + 1}</span>
                <span className="project-card__category">{project.category}</span>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                {project.features && project.features.length > 0 && (
                  <ul className="project-card__features">
                    {project.features.map((feature, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={14} aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-card__tags">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--sm btn--outline"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--sm btn--primary"
                    >
                      <ExternalLink size={16} aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn--sm btn--primary"
                      onClick={() => setPreviewProject(project)}
                    >
                      <Eye size={16} aria-hidden="true" />
                      <span>Live Demo</span>
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {previewProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setPreviewProject(null)}
        >
          <div className="glass-card modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-card__close"
              onClick={() => setPreviewProject(null)}
              aria-label="Close project preview"
            >
              <X size={20} />
            </button>

            <div className="modal-card__image-wrap">
              <img
                src={previewProject.image}
                alt={previewProject.title}
                className="modal-card__image"
              />
            </div>

            <span className="project-card__category modal-card__category">
              {previewProject.category}
            </span>
            <h3 id="project-modal-title" className="modal-card__title">
              {previewProject.title}
            </h3>
            <p className="modal-card__description">{previewProject.description}</p>

            {previewProject.features && previewProject.features.length > 0 && (
              <ul className="project-card__features modal-card__features">
                {previewProject.features.map((feature, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={15} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="project-card__tags">
              {previewProject.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <p className="modal-card__note">
              Live deployment URL is not linked yet. Add a hosted URL to{' '}
              <code>liveDemoUrl</code> in <code>src/data/portfolioData.js</code> to launch it
              directly from this button.
            </p>

            <div className="modal-card__actions">
              <a
                href={previewProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--sm btn--primary"
              >
                <Github size={16} aria-hidden="true" />
                <span>View on GitHub</span>
              </a>
              <button
                type="button"
                className="btn btn--sm btn--outline"
                onClick={() => setPreviewProject(null)}
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
