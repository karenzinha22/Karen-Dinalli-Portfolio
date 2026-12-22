import { Button } from '../Button/Button';

export function ApplicantsClose() {
  return (
    <>
      <section className="ap-section" aria-labelledby="applicants-reflection-heading">
        <div className="ap-column">
          <div className="ap-reflection">
            <p className="ap-reflection__kicker">REFLECTION</p>
            <h2 id="applicants-reflection-heading">
              The platform knew what was missing. Now the experience can explain it.
            </h2>
            <p>
              A product can have the right rules and validation and still leave people stuck
              if those rules stay invisible. Combining behavioural data, session replays and
              a focused UX audit turned a client complaint into a clear design opportunity.
              The answer wasn&apos;t more information on screen. It was the right information
              at the right moment.
            </p>
          </div>
        </div>
      </section>

      <section className="ap-end" aria-label="End of case study">
        <div>
          <h2>you&apos;ve reached the end!</h2>
          <p>Thanks for your attention :)</p>
        </div>
        <Button
          icon={false}
          onClick={() => {
            const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
          }}
        >
          BACK TO THE TOP
        </Button>
      </section>
    </>
  );
}
