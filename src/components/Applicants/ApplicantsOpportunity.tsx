import { assets } from './applicantsAssets';

const principles = [
  {
    title: 'Visibility',
    body: 'Make every applicant and their completion status easy to identify.',
    icon: assets.visibility,
  },
  {
    title: 'Feedback',
    body: 'Flag missing information and unfinished steps, the same way, every time.',
    icon: assets.feedback,
  },
  {
    title: 'Guidance',
    body: "Say what's missing, who it belongs to and where to go to fix it.",
    icon: assets.guidance,
  },
];

export function ApplicantsOpportunity() {
  return (
    <section className="ap-section" aria-labelledby="applicants-opportunity-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">4.0 · DEFINING THE OPPORTUNITY</p>
          <h2 id="applicants-opportunity-heading" className="ap-title ap-title--compact">
            From showing information to guiding action
          </h2>
        </div>

        <article className="ap-card ap-hmw">
          <p className="ap-hmw__label">How might we</p>
          <p>
            …how might we help brokers identify all applicants, understand what information
            is required from each one, and clearly see what&apos;s missing throughout the
            journey, so they can move forward with confidence?
          </p>
        </article>

        <div className="ap-grid-3">
          {principles.map((principle) => (
            <article className="ap-card ap-principle" key={principle.title}>
              <span className="ap-principle__icon">
                <img src={principle.icon} alt="" width="24" height="24" />
              </span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
