import { Link } from 'react-router';
import { Button } from '../Button/Button';
import './CaseStudyEnd.css';

type CaseStudyEndProps = {
  nextLabel: string;
  nextHref: string;
};

function scrollToTop() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}

export function CaseStudyEnd({ nextLabel, nextHref }: CaseStudyEndProps) {
  return (
    <>
      <section className="case-end" aria-label="End of case study">
        <div className="page-container">
          <h2>you&apos;ve reached the end!</h2>
          <p>Thanks for your attention :)</p>
          <Button icon={false} onClick={scrollToTop}>
            BACK TO THE TOP
          </Button>
        </div>
      </section>

      <nav className="case-next" aria-label="Next case study">
        <div className="page-container case-next__row">
          <p className="case-next__label">NEXT CASE</p>
          <Link
            className="case-next__link"
            to={nextHref}
            aria-label={`Next case: ${nextLabel}`}
          >
            <span>{nextLabel}</span>
            <span className="case-next__arrow" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </nav>
    </>
  );
}
