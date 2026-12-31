import { Link } from 'react-router';
import { Button } from '../Button/Button';
import { Tag } from '../Tag/Tag';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import type { DescriptionPart, Project } from './types';
import './Projects.css';

function isInAppPath(href: string) {
  return href.startsWith('/') && !href.startsWith('//');
}

type ProjectCardProps = {
  project: Project;
};

function renderParagraph(parts: string | DescriptionPart[]) {
  if (typeof parts === 'string') {
    return <p>{parts}</p>;
  }

  return (
    <p>
      {parts.map((part, index) =>
        part.highlight ? (
          <span key={index} className="project-card__highlight">
            {part.text}
          </span>
        ) : (
          <span key={index}>{part.text}</span>
        ),
      )}
    </p>
  );
}

export function ProjectCard({ project }: ProjectCardProps) {
  const ref = useScrollReveal<HTMLElement>();
  const rawHref =
    project.ctaIcon === false
      ? undefined
      : (project.ctaHref ?? `#${project.id}`);
  const appPath = rawHref && isInAppPath(rawHref) ? rawHref : null;
  const projectHref = rawHref;

  const image = (
    <div className="project-card__image-frame">
      <img
        src={project.imageSrc}
        alt={project.imageAlt}
        className="project-card__image"
        loading="lazy"
      />
    </div>
  );

  return (
    <article
      ref={ref}
      id={project.id}
      className={`project-card reveal project-card--${project.accent}`}
      aria-labelledby={`project-${project.id}-title`}
    >
      <div className="project-card__visual reveal-stagger" data-delay="2">
        {appPath ? (
          <Link
            to={appPath}
            className="project-card__image-link"
            aria-label={`View ${project.name} case study`}
          >
            {image}
          </Link>
        ) : projectHref ? (
          <a
            href={projectHref}
            className="project-card__image-link"
            aria-label={`View ${project.name} case study`}
          >
            {image}
          </a>
        ) : (
          image
        )}
      </div>

      <div className="project-card__copy">
        <div className="project-card__intro reveal-stagger">
          <div className="project-card__heading">
            <p className="project-card__meta">{project.metadata}</p>
            <h3 id={`project-${project.id}-title`} className="project-card__identity">
              <span className="project-card__number">{project.number}</span>
              {appPath ? (
                <Link to={appPath} className="project-card__title-link">
                  {project.name}
                </Link>
              ) : projectHref ? (
                <a href={projectHref} className="project-card__title-link">
                  {project.name}
                </a>
              ) : (
                <span className="project-card__name">{project.name}</span>
              )}
            </h3>
          </div>

          <p className="project-card__statement">{project.statement}</p>
        </div>

        <div className="project-card__details reveal-stagger">
          <ul className="project-card__tags">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Tag variant="discipline" label={tag} />
              </li>
            ))}
          </ul>

          <div className="project-card__description">
            {project.description.paragraphs.map((paragraph, index) => (
              <div key={index}>{renderParagraph(paragraph)}</div>
            ))}
          </div>

          {project.ctaIcon === false ? (
            <p className="project-card__coming-soon">{project.ctaLabel}</p>
          ) : (
            <Button
              variant="secondary"
              href={projectHref!}
              arrowDirection="right"
              icon
              className="project-card__cta button--flush-start"
            >
              {project.ctaLabel}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
