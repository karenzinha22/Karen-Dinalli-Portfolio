import { Tag } from '../Tag/Tag';
import { WebPortalLightbox } from '../WebPortal/WebPortalLightbox';
import { assets } from './applicantsAssets';

const steps = [
  {
    index: '01',
    title: 'Set clear expectations',
    body: 'An instruction says every applicant must be completed. A "2 applicants" tag shows who\'s on the case, "Applicant 1 of 2" shows where you are, and "Continue with applicant 2" points to what\'s next.',
    image: assets.expectations,
    alt: 'Personal details with an applicant count, Applicant 1 of 2, and a continue action for applicant 2',
    frame: 'ap-shot__frame--solution-a',
  },
  {
    index: '02',
    title: 'Make incomplete steps visible',
    body: 'Move on without finishing everyone, and the step gets a warning marker in the progress bar. It stays visible wherever you are in the journey.',
    image: assets.progress,
    alt: 'Address history step with a warning marker still showing on Personal details in the progress bar',
    frame: 'ap-shot__frame--solution-b',
    flip: true,
  },
  {
    index: '03',
    title: 'Explain what needs attention',
    body: "Back on the step, a banner names the applicant who's still incomplete, and their tab carries a warning icon. No guessing, no clicking around.",
    image: assets.attention,
    alt: 'Personal details with a banner for applicant 2 and a warning on Mariah Dell’s tab',
    frame: 'ap-shot__frame--solution-c',
  },
  {
    index: '04',
    title: 'Guide brokers straight to missing fields',
    body: 'Open that applicant and every missing mandatory field is highlighted with a clear message. Brokers fix it instead of hunting for it.',
    image: assets.missingFields,
    alt: 'Applicant 2’s personal details, with each missing mandatory field marked This field is required',
    frame: 'ap-shot__frame--solution-d',
    flip: true,
  },
];

const journeySteps = [
  'Personal details',
  'Existing mortgages',
  'Address history',
  'Financial commitments',
  'Current income',
  'Future changes',
];

export function ApplicantsSolution() {
  return (
    <section className="ap-band ap-band--deep" aria-labelledby="applicants-solution-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">7.0 · DESIGNING THE SOLUTION</p>
          <h2 id="applicants-solution-heading" className="ap-title ap-title--compact">
            Connecting the applicant, the missing info and the next action
          </h2>
          <p className="ap-lede">
            Instead of asking brokers to remember the rules, the interface now walks them
            through.
          </p>
        </div>

        {steps.map((step) => (
          <article
            className={`ap-solution${step.flip ? ' ap-solution--flip' : ''}${
              step.index === '01' ? ' ap-solution--lead' : ''
            }`}
            key={step.index}
          >
            <div className="ap-solution__copy">
              <p className="ap-solution__index">{step.index}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </div>
            <figure className="ap-shot">
              <div className={`ap-shot__frame ap-shot__frame--lift ${step.frame}`}>
                <WebPortalLightbox src={step.image} alt={step.alt}>
                  <img src={step.image} alt={step.alt} />
                </WebPortalLightbox>
              </div>
            </figure>
          </article>
        ))}

        <div className="ap-solution-walkthrough">
          <h3>One journey. A clearer way forward.</h3>
          <p className="ap-lede ap-lede--follow">
            See how the redesigned experience brings applicant information, progress
            indicators and validation together, helping brokers understand what needs
            attention and what to do next.
          </p>
          <figure className="ap-shot">
            <div className="ap-shot__frame ap-shot__frame--walkthrough">
              <video
                src={assets.solutionWalkthrough}
                poster={assets.solutionWalkthroughPoster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Walkthrough of the redesigned multi-applicant DIP journey"
              />
            </div>
            <figcaption className="ap-shot__caption">
              Missing details are flagged for every applicant.
            </figcaption>
          </figure>
        </div>

        <div className="ap-span">
          <h3>Consistent across the whole journey</h3>
          <p>
            The issue wasn&apos;t one screen, so the fix isn&apos;t either. The same
            patterns apply to all six applicant steps.
          </p>
          <ul className="tag-list">
            {journeySteps.map((step) => (
              <li key={step}>
                <Tag variant="basic" label={step} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
