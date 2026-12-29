import { Button } from '../Button/Button';
import { SelectedWorkHeader } from './SelectedWorkHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { playgroundExperiments } from './experimentsData';
import './Experiments.css';

export function Experiments() {
  const introRef = useScrollReveal<HTMLDivElement>();
  const gridRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="experiments" aria-labelledby="experiments-heading">
      <div className="page-container projects-section__inner">
        <SelectedWorkHeader label="EXPERIMENTS" headingId="experiments-label" />
        <div className="experiments__body">
          <div ref={introRef} className="experiments__intro reveal">
            <h2 id="experiments-heading" className="experiments__headline reveal-stagger" data-delay="2">
              Design <span className="experiments__accent">playground.</span>
            </h2>
            <p className="experiments__copy reveal-stagger" data-delay="3">
              A collection of explorations where creativity meets curiosity. No rules,
              just design.
            </p>
          </div>

          <div ref={gridRef} className="experiments__grid reveal">
            {playgroundExperiments.map((item, index) => (
              <article
                key={item.id}
                id={item.id}
                className={`experiment-card experiment-card--${item.id} reveal-stagger`}
                data-delay={String(Math.min(index + 2, 4))}
              >
                <div className="experiment-card__visual">
                  <a
                    href={item.href}
                    className="experiment-card__image-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.name} on Behance`}
                  >
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      className="experiment-card__image"
                      loading="lazy"
                    />
                  </a>
                </div>
                <div className="experiment-card__body">
                  <div className="experiment-card__text">
                    <div className="experiment-card__heading">
                      {item.metadata ? (
                        <p className="experiment-card__meta-line">{item.metadata}</p>
                      ) : null}
                      <div className="experiment-card__meta">
                        <p className="experiment-card__name">{item.name}</p>
                        <p className="experiment-card__year">{item.year}</p>
                      </div>
                    </div>
                    <h3 className="experiment-card__title">{item.title}</h3>
                    <p className="experiment-card__copy">{item.body}</p>
                  </div>
                  <Button
                    variant="secondary"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    arrowDirection="right"
                    className="experiment-card__cta button--flush-start"
                  >
                    VIEW ON BEHANCE
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
