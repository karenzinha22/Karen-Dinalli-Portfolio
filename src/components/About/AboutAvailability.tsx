import { Button } from '../Button/Button';
import { emailHref } from './aboutPageData';

export function AboutAvailability() {
  return (
    <section className="about-avail" aria-labelledby="about-avail-heading">
      <div className="page-container">
        <div className="about-avail__card">
          <div className="about-avail__visual">
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet="/images/about/availability-portrait-wide.jpg"
              />
              <img
                className="about-avail__image"
                src="/images/about/availability-portrait-desktop.jpg"
                alt="Editorial portrait of Karen seated with a red geometric overlay"
              />
            </picture>
          </div>

          <div className="about-avail__content">
            <div className="about-avail__text">
              <p className="about-avail__status">
                <span className="about-avail__status-dot" aria-hidden="true" />
                AVAILABLE FOR WORK
              </p>
              <h2 id="about-avail-heading" className="about-avail__heading">
                Need a designer who takes{' '}
                <span className="about-page__accent">ownership</span>?
              </h2>
              <p className="about-avail__copy">
                Feel free to hit me up. I&apos;m looking forward to hearing from you :)
              </p>
            </div>
            <Button
              variant="secondary"
              href={emailHref}
              arrowDirection="right"
              className="button--flush-start"
            >
              EMAIL ME
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
