import { Tag } from '../Tag/Tag';
import { assets } from './applicantsAssets';

const problems = [
  {
    title: 'Tabs, not steps',
    body: 'Applicants sat in separate tabs, but Previous and Next moved between journey steps, not people.',
  },
  {
    title: 'No count, no instruction',
    body: 'Nothing said how many applicants there were, or that each one had to be completed.',
  },
  {
    title: 'Long forms, lost tabs',
    body: 'Scrolling through long forms, the second tab simply slipped out of view and out of mind.',
  },
  {
    title: 'Errors found late',
    body: "Missing fields only showed after opening that applicant's tab, often several steps later.",
  },
];

const questions = [
  'How many applicants?',
  'Whose info is missing?',
  'Which step needs attention?',
  'What do I do next?',
];

export function ApplicantsProblem() {
  return (
    <section className="ap-band" aria-labelledby="applicants-problem-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">2.0 · UNDERSTANDING THE PROBLEM</p>
          <h2 id="applicants-problem-heading" className="ap-title">
            The second applicant was easy to overlook
          </h2>
          <p className="ap-lede">
            The issue was reported by clients: brokers were completing the first
            applicant&apos;s information, clicking Next and assuming the step was finished.
            The way the screen explained them wasn&apos;t.
          </p>
        </div>

        <figure className="ap-shot">
          <div className="ap-shot__frame ap-shot__frame--walkthrough">
            <video
              src={assets.walkthrough}
              poster={assets.walkthroughPoster}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Walkthrough of the earlier multi-applicant DIP journey"
            />
          </div>
          <figcaption className="ap-shot__caption">
            Multiple applicants, multiple details, and no clear indication of what was
            still missing.
          </figcaption>
        </figure>

        <div className="ap-grid-4">
          {problems.map((problem, index) => (
            <article className="ap-problem" key={problem.title}>
              <p className="ap-problem__index">{index + 1}</p>
              <h3>{problem.title}</h3>
              <p>{problem.body}</p>
            </article>
          ))}
        </div>

        <div className="ap-callout">
          <h3>The real problem wasn&apos;t the validation. It was the lack of feedback.</h3>
          <div>
            <p>The system knew what was missing and blocked incomplete applications. It never explained:</p>
            <ul className="tag-list ap-chips">
              {questions.map((question) => (
                <li key={question}>
                  <Tag variant="discipline" label={question} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
