import { Tag } from '../Tag/Tag';
import { WebPortalBand } from './WebPortalContext';
import { H, Label } from './WebPortalPrimitives';

export function WebPortalResearch() {
  return (
    <>
    <section className="wp-section" aria-labelledby="wp-research-heading">
      <div className="page-container">
        <Label>5.0 · RESEARCH & DISCOVERY</Label>
        <div className="wp-split">
          <div>
            <h2 id="wp-research-heading" className="wp-h2">
              Research across 7 roles
            </h2>
            <p className="wp-body">
              To ensure the Web Portal redesign addressed real <H>user needs</H>, we conducted
              interviews with key user groups across the platform, including front office, middle
              office, and back office teams.
            </p>
            <p className="wp-body">
              These conversations helped uncover day-to-day challenges, workflow inefficiencies,
              and unmet needs within the current experience.
            </p>
          </div>
          <ul className="wp-stats wp-d" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            <li className="wp-card wp-stat">
              <p className="wp-stat__value">12</p>
              <p className="wp-stat__label">internal users interviewed during the initial research</p>
            </li>
            <li className="wp-card wp-stat">
              <p className="wp-stat__value">7</p>
              <p className="wp-stat__label">Distinct user roles</p>
            </li>
            <li className="wp-card wp-stat">
              <p className="wp-stat__value">23</p>
              <p className="wp-stat__label">Usability issues identified</p>
            </li>
          </ul>
          <div className="wp-m">
            <ul className="wp-stats wp-stats--mobile" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
              <li className="wp-card wp-stat">
                <p className="wp-stat__value">12</p>
                <p className="wp-stat__label">internal users interviewed during the initial research</p>
              </li>
              <li className="wp-card wp-stat">
                <p className="wp-stat__value">7</p>
                <p className="wp-stat__label">Distinct user roles</p>
              </li>
              <li className="wp-card wp-stat">
                <p className="wp-stat__value">23</p>
                <p className="wp-stat__label">Usability issues identified</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="wp-stack" style={{ marginTop: '1.75rem' }}>
          <article className="wp-card wp-finding">
            <div className="wp-finding__head">
              <h3>🔍 Search</h3>
              <Tag variant="colorful" color="gold" label="HIGH FREQUENCY" />
            </div>
            <p className="wp-finding__meta">8 of 12 sessions cited search pain</p>
            <ul>
              <li>
                <strong>Entity pre-selection blocks the search flow:</strong> Before typing, users
                must choose what kind of entity to search. This extra mandatory step slows down a
                routine action performed dozens of times per day.
              </li>
              <li>
                <strong>Active and archived accounts mixed in results:</strong> Searching a client
                returns all accounts with no visual separation. In a live client call, users risk
                taking action on the wrong account.
              </li>
              <li>
                <strong>Search auto-redirects without warning:</strong> When there is one match,
                the system navigates directly to it. Users expecting a list are disoriented.
              </li>
            </ul>
            <blockquote>
              “As a back-office user, I want a fast, prominent search that intelligently interprets
              my input and allows me to refine results, so I can reliably find the right customer
              in seconds.”
            </blockquote>
          </article>

          <article className="wp-card wp-finding">
            <div className="wp-finding__head">
              <h3>👷‍♀️ Client Details</h3>
              <Tag variant="colorful" color="red" label="CRITICAL" />
            </div>
            <p className="wp-finding__meta">6 of 12 sessions cited client details pain</p>
            <ul>
              <li>Switching contact tabs doesn't update the active contact.</li>
              <li>
                Contact ID not visible in client details — users must navigate to the User Trail to
                find it.
              </li>
              <li>
                Account dropdown shows only IDs — impossible to distinguish accounts without
                clicking each one.
              </li>
            </ul>
            <blockquote>
              “As a back-office user, I want a single customer overview that summarizes the
              customer and their linked accounts so I can understand the situation at a glance.”
            </blockquote>
          </article>
        </div>
      </div>
    </section>
    <WebPortalBand />
    <section className="wp-section" aria-labelledby="wp-needs-heading">
      <div className="page-container">
        <div className="wp-split">
          <div>
            <p className="wp-kicker wp-kicker--ochre">BASED ON THESE FINDINGS</p>
            <h2 id="wp-needs-heading" className="wp-h2">What the new Web Portal needs to be</h2>
          </div>
          <div className="wp-principles">
            <article className="wp-card">
              <h3 className="wp-principle-title">Same patterns, everywhere</h3>
              <Tag variant="discipline" label="PREDICTABLE" />
              <p className="wp-body" style={{ marginTop: '0.75rem' }}>
                Filters, search, layouts, tables, and terminology must behave consistently across
                every screen. Users should never have to re-learn the same interaction in a
                different section.
              </p>
            </article>
            <article className="wp-card">
              <h3 className="wp-principle-title">Show me what I need, where I am</h3>
              <Tag variant="discipline" label="CONTEXTUAL" />
              <p className="wp-body" style={{ marginTop: '0.75rem' }}>
                The right information must be available at the point of action, not two tabs away.
                Users shouldn't need a second screen to make a confident decision.
              </p>
            </article>
            <article className="wp-card">
              <h3 className="wp-principle-title">I can rely on what I see</h3>
              <Tag variant="discipline" label="TRUSTWORTHY" />
              <p className="wp-body" style={{ marginTop: '0.75rem' }}>
                Session state, audit trails, contact context and account status must be accurate
                and stable. If users can't trust the data on screen, every action becomes a risk.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
