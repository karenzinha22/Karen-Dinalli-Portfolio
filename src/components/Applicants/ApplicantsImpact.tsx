import { CheckIcon } from './ApplicantsIcons';

const outcomes = [
  {
    title: 'Better applicant visibility',
    body: "Brokers see how many applicants there are and which one they're on.",
  },
  {
    title: 'Clearer feedback',
    body: "Progress markers, banners and field validation point to what's incomplete.",
  },
  {
    title: 'Less back and forth',
    body: 'Less time reopening finished sections and searching for gaps.',
  },
  {
    title: 'Fewer late surprises',
    body: 'Missing details surface early, not right before Product selection.',
  },
];

const signals = [
  'DIP journeys going back from Product selection',
  'Repeated clicks on disabled navigation',
  'Time spent troubleshooting missing information',
];

const next = [
  {
    title: 'React + new design system',
    body: 'The planned move is a chance to rethink how applicant info is shown across the journey.',
  },
  {
    title: 'Applicant status in the progress bar',
    body: 'Show not just which step is incomplete, but which applicant needs attention.',
  },
  {
    title: 'Amplitude',
    body: 'More flexible tracking of journeys, drop-offs and friction, so we can validate decisions and prove improvements.',
  },
];

export function ApplicantsImpact() {
  return (
    <section className="ap-section" aria-labelledby="applicants-impact-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">8.0 · EXPECTED IMPACT AND NEXT STEPS</p>
          <h2 id="applicants-impact-heading" className="ap-title ap-title--compact">
            A clearer journey, with less guesswork
          </h2>
        </div>

        <div className="ap-grid-4">
          {outcomes.map((outcome) => (
            <article className="ap-card ap-outcome" key={outcome.title}>
              <h3>{outcome.title}</h3>
              <p>{outcome.body}</p>
            </article>
          ))}
        </div>

        <div className="ap-measure">
          <article className="ap-measure__card">
            <h3>How I&apos;ll measure success</h3>
            <p>The Datadog dashboard is the baseline. After release I&apos;ll compare the same signals:</p>
            <ul className="ap-checks">
              {signals.map((signal) => (
                <li key={signal}>
                  <CheckIcon />
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
            <p className="ap-caveat">
              These are expected outcomes, not measured results yet. The design is agreed
              and moving to implementation.
            </p>
          </article>

          <article className="ap-next">
            <h3>What&apos;s next</h3>
            {next.map((item) => (
              <div className="ap-next__item" key={item.title}>
                <h4>{item.title.toUpperCase()}</h4>
                <p>{item.body}</p>
              </div>
            ))}
          </article>
        </div>
      </div>
    </section>
  );
}
