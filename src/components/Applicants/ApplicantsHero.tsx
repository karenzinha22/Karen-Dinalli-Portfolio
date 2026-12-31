import { Link } from 'react-router';
import { Tag } from '../Tag/Tag';
import { WebPortalLightbox } from '../WebPortal/WebPortalLightbox';
import { assets } from './applicantsAssets';

const facts = [
  { label: 'Role', value: 'Product Designer' },
  { label: 'Product', value: 'Ohpen Broker Portal' },
  { label: 'Scope', value: 'Multi-applicant experience across the DIP journey' },
  { label: 'Year', value: '2026' },
];

export function ApplicantsHero() {
  return (
    <header className="ap-hero">
      <div className="ap-column">
        <div className="ap-hero__intro">
          <Link to="/projects" className="ap-back">
            <span className="ap-back__icon" aria-hidden="true">
              ←
            </span>
            Back
          </Link>

          <div className="ap-hero__copy">
            <Tag
              variant="status"
              status="in-review"
              label="IN REVIEW"
              className="ap-status"
            />
            <h1 className="ap-hero__title">
              Every applicant visible.
              <br />
              Every step clear.
            </h1>
            <p className="ap-hero__lede">
              Making multi-applicant mortgage journeys clearer, more predictable and easier
              to complete.
            </p>
          </div>

          <dl className="ap-meta">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label.toUpperCase()}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="ap-shot ap-hero__visual">
          <div className="ap-shot__frame ap-shot__frame--hero ap-shot__frame--lift">
            <WebPortalLightbox
              src={assets.hero}
              alt="Broker Portal personal details step, with two applicants and a prompt to continue with applicant 2"
            >
              <img
                src={assets.hero}
                alt="Broker Portal personal details step, with two applicants and a prompt to continue with applicant 2"
              />
            </WebPortalLightbox>
          </div>
        </figure>
      </div>
    </header>
  );
}
