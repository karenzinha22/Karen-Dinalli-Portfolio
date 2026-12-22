import { WebPortalLightbox } from '../WebPortal/WebPortalLightbox';
import { assets } from './applicantsAssets';

export function ApplicantsApproaches() {
  return (
    <section className="ap-section" aria-labelledby="applicants-approaches-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">5.0 · EXPLORING DIFFERENT APPROACHES</p>
          <h2 id="applicants-approaches-heading" className="ap-title ap-title--compact">
            Balancing clarity and complexity
          </h2>
          <p className="ap-lede">
            I explored different ways to improve the multi-applicant experience. The main
            challenge was finding a solution that made applicant information easier to
            understand without introducing unnecessary complexity into an already long
            journey.
          </p>
        </div>

        <div className="ap-grid-2">
          <article className="ap-option ap-option--chosen">
            <div className="ap-shot__frame ap-shot__frame--option">
              <WebPortalLightbox
                src={assets.option1}
                alt="Option 1 keeps applicant tabs and adds a warning when the second applicant is still incomplete"
              >
                <img
                  src={assets.option1}
                  alt="Option 1 keeps applicant tabs and adds a warning when the second applicant is still incomplete"
                />
              </WebPortalLightbox>
            </div>
            <div className="ap-option__body">
              <div className="ap-option__heading">
                <h3>Option 1 · A guided applicant experience</h3>
                <span className="ap-tag ap-tag--chosen">Chosen</span>
              </div>
              <p>
                Keep the page structure and tabs. Add a clear instruction, an applicant
                count, &quot;Applicant 1 of 2&quot;, a direct &quot;Continue with applicant
                2&quot; action, plus banners, tab warnings and field validation.
              </p>
            </div>
          </article>

          <article className="ap-option">
            <div className="ap-shot__frame ap-shot__frame--option">
              <WebPortalLightbox
                src={assets.option2}
                alt="Option 2 places each applicant in a separate card on one long page"
              >
                <img
                  src={assets.option2}
                  alt="Option 2 places each applicant in a separate card on one long page"
                />
              </WebPortalLightbox>
            </div>
            <div className="ap-option__body">
              <div className="ap-option__heading">
                <h3>Option 2 · All applicants on one page</h3>
                <span className="ap-tag ap-tag--parked">Parked for later</span>
              </div>
              <p>
                Each applicant in their own card, status visible at a glance. Well received
                by the PM, but with income, address history and commitments for up to four
                people, pages would get very long.
              </p>
            </div>
          </article>
        </div>

        <div className="ap-why">
          <h3>Why Option 1?</h3>
          <p>
            It fixed the immediate usability problem while keeping existing pages and
            components. A focused change that fits current constraints and sets a foundation
            for what&apos;s next. The team agreed the direction.
          </p>
        </div>
      </div>
    </section>
  );
}
