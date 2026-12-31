import { Link } from 'react-router';
import { Tag } from '../Tag/Tag';
import { assets } from './midofficeAssets';

export function MidOfficeHero() {
  return (
    <header className="wp-hero">
      <div className="page-container">
        <Link to="/projects" className="wp-hero__back">
          <span className="wp-m-inline" aria-hidden="true">
            ←{' '}
          </span>
          Back
        </Link>
        <div className="wp-hero__rule" />

        <div className="wp-hero__intro">
          <Tag
            variant="status"
            status="published"
            label="SHIPPED"
            className="wp-hero__badge"
          />
          <h1 id="midoffice-heading" className="wp-hero__title">
            MidOffice
          </h1>
          <p className="mo-hero__subtitle">Redesigning a 12-Year-Old Mortgage Platform</p>
          <p className="wp-hero__lede">
            Transforming a legacy mortgage MidOffice platform into a scalable, modern, and
            user-centered experience through UX research, frontend migration, and strategic
            redesign.
          </p>
        </div>

        <dl className="wp-meta">
          <div>
            <dt>ROLE</dt>
            <dd>Product Designer I</dd>
          </div>
          <div>
            <dt>TEAM</dt>
            <dd>2 Product designers, 2 PM's, 1 technical lead, 3 engineers and 1 architect</dd>
          </div>
          <div>
            <dt>SCOPE</dt>
            <dd>
              Improving the experience of managing and processing mortgage applications across three
              core areas.
            </dd>
          </div>
          <div>
            <dt>YEAR</dt>
            <dd>2025-2026</dd>
          </div>
        </dl>

        <div className="wp-hero__visual">
          <img src={assets.hero} alt="Tablet showing the MidOffice case list" />
        </div>
      </div>
    </header>
  );
}
