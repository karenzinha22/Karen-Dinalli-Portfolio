import { Button } from '../Button/Button';
import { SelectedWorkHeader } from '../Projects/SelectedWorkHeader';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { cvHref, experience, linkedInHref } from './aboutPageData';

export function AboutExperience() {
  const contentRef = useScrollReveal<HTMLDivElement>();
  const listRef = useScrollReveal<HTMLDivElement>();
  const actionsRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="about-work" aria-labelledby="about-work-heading">
      <div className="page-container projects-section__inner">
        <SelectedWorkHeader label="THE WORK" headingId="about-work-label" />
        <div className="about-work__inner">
        <div ref={contentRef} className="about-work__content reveal">
          <h2 id="about-work-heading" className="about-page__display about-page__display--section reveal-stagger" data-delay="2">
            <span>From pixels to product</span>
            <span className="about-page__accent">thinking.</span>
          </h2>

          <p className="about-work__copy reveal-stagger" data-delay="3">
            12 years shaping visual experiences, now bringing that craft into the
            world of Product Design. My approach combines visual thinking, user
            empathy and problem-solving to make complex products feel simple.
            Currently designing B2B fintech experiences at Ohpen, across mortgages,
            lending, investments, savings and pensions.
          </p>
        </div>

        <div ref={listRef} className="about-work__timeline reveal">
          <ol className="about-work__list">
            {experience.map((item) => (
              <li key={`${item.years}-${item.role}`} className="about-work__item">
                <p className="about-work__years">{item.years}</p>
                <div className="about-work__marker" aria-hidden="true" />
                <div className="about-work__role">
                  <p className="about-work__company">{item.company}</p>
                  <p className="about-work__title">{item.role}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div ref={actionsRef} className="about-work__actions reveal">
          <Button
            variant="primary"
            href={cvHref}
            icon={false}
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW CV
          </Button>
          <Button
            variant="secondary"
            href={linkedInHref}
            arrowDirection="right"
            target="_blank"
            rel="noopener noreferrer"
          >
            VISIT MY LINKEDIN
          </Button>
        </div>
        </div>
      </div>
    </section>
  );
}
