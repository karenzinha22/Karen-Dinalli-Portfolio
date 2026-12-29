import { WebPortalLightbox } from '../WebPortal/WebPortalLightbox';
import { assets } from './applicantsAssets';
import { QuoteMark } from './ApplicantsIcons';

const clientOne: { value: string; body: string; suffix?: string }[] = [
  {
    value: '29%',
    body: 'of DIPs (107) hit a “This field is required” message at least once',
  },
  {
    value: '66%',
    body: 'of cases with required-field messages on applicant steps (54 of 82) were likely multi-applicant',
  },
  {
    value: '+9.4',
    suffix: ' min',
    body: 'longer median completion time for those multi-applicant cases',
  },
];

const clientTwo = [
  { value: '61%', body: 'showed at least one sign of being blocked' },
  { value: '41%', body: "clicked Next and the form didn't move" },
  { value: '33%', body: 'saw a required-field message' },
];

const quotes = [
  "It's not necessarily clear that there's two customers linked to the same case.",
  'The error messages were too generic.',
  'Not highlighting the errors drives phone calls to April.',
  'An error summary at the top of the step that lists the missing fields would be helpful.',
];

const findings = [
  {
    title: 'Low applicant visibility',
    body: "Brokers didn't always know another applicant was on the case, or that their details were still incomplete.",
  },
  {
    title: 'Unclear, inconsistent feedback',
    body: "Error messages didn't say what was missing or where to take action.",
  },
  {
    title: 'Limited progress guidance',
    body: "The progress bar didn't flag which steps needed attention, so brokers went backwards to investigate.",
  },
];

function Bar({
  label,
  value,
  width,
  tone = 'vermilion',
}: {
  label: string;
  value: string;
  width: string;
  tone?: 'vermilion' | 'dust';
}) {
  return (
    <div className="ap-bar">
      <div className="ap-bar__row">
        <span>{label}</span>
        <strong className={tone === 'dust' ? 'is-muted' : undefined}>{value}</strong>
      </div>
      <div className="ap-bar__track">
        <div
          className={`ap-bar__fill${tone === 'dust' ? ' ap-bar__fill--dust' : ''}`}
          style={{ width }}
        />
      </div>
    </div>
  );
}

export function ApplicantsEvidence() {
  return (
    <section className="ap-band ap-band--paper ap-band--deep" aria-labelledby="applicants-evidence-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">4.0 · FROM OBSERVATION TO EVIDENCE</p>
          <h2 id="applicants-evidence-heading" className="ap-title">
            Turning client feedback into measurable behaviour
          </h2>
          <p className="ap-lede">
            The Product Manager had passed on what clients were saying. I wanted to know if
            brokers&apos; real behaviour backed it up, so I built Datadog funnels for the DIP
            journey of both clients (October to November) and paired them with session
            replays and conversations with users.
          </p>
        </div>

        <h3 className="ap-evidence__subhead">What the data revealed</h3>

        <article className="ap-card ap-panel">
          <p className="ap-panel__kicker">CLIENT 1 · 366 DIPS</p>
          <h3 className="ap-panel__title">Incomplete information was a recurring issue</h3>
          <div className="ap-grid-3">
            {clientOne.map((stat) => (
              <article className="ap-stat" key={stat.value}>
                <p className="ap-stat__value">
                  {stat.value}
                  {stat.suffix && <span>{stat.suffix}</span>}
                </p>
                <p>{stat.body}</p>
              </article>
            ))}
          </div>
          <div className="ap-bars">
            <article className="ap-bar-card">
              <h4>Multi-applicant cases are overrepresented</h4>
              <Bar
                label="Among cases with required-field messages"
                value="66%"
                width="66%"
              />
              <Bar label="Across all DIPs" value="~41%" width="41%" tone="dust" />
            </article>
            <article className="ap-bar-card">
              <h4>…and they take longer to complete</h4>
              <Bar
                label="Likely multi-applicant, with missing-field messages"
                value="22.5 min"
                width="100%"
              />
              <Bar
                label="All 212 DIPs created and submitted"
                value="13.1 min"
                width="58%"
                tone="dust"
              />
            </article>
          </div>
        </article>

        <article className="ap-card ap-client2">
          <div>
            <p className="ap-panel__kicker">CLIENT 2 · 157 DIPS</p>
            <h3 className="ap-panel__title">Brokers got stuck, with no clue why</h3>
            <p className="ap-lede">
              Few multi-applicant cases here, but the same need for clearer validation and
              navigation feedback.
            </p>
          </div>
          <div className="ap-client2__stats">
            {clientTwo.map((stat) => (
              <article className="ap-stat" key={stat.value}>
                <p className="ap-stat__value">{stat.value}</p>
                <p>{stat.body}</p>
              </article>
            ))}
          </div>
        </article>

        <figure className="ap-shot">
          <div className="ap-shot__frame ap-shot__frame--dashboard">
            <WebPortalLightbox
              src={assets.datadog}
              alt="Datadog dashboard tracking applicant steps, required-field messages and DIP completion time"
            >
              <img
                src={assets.datadog}
                alt="Datadog dashboard tracking applicant steps, required-field messages and DIP completion time"
              />
            </WebPortalLightbox>
          </div>
          <figcaption className="ap-shot__caption">
            The Datadog dashboard I built to track multi-applicant behaviour. It&apos;s now
            the baseline for measuring the redesign.
          </figcaption>
        </figure>

        <div>
          <h3 className="ap-evidence__subhead">Listening to the people behind the data</h3>
          <p className="ap-lede ap-lede--follow">
            I asked both clients for three contacts each, and spoke with six people across
            advisor and lender roles. One theme came up every time: the platform needed to
            speak up when something required attention.
          </p>
        </div>

        <div className="ap-grid-4">
          {quotes.map((quote) => (
            <figure className="ap-quote" key={quote}>
              <QuoteMark />
              <p>{quote}</p>
            </figure>
          ))}
        </div>

        <div>
          <h3 className="ap-evidence__subhead">Connecting the numbers to the experience</h3>
          <p className="ap-lede ap-lede--follow">
            Datadog showed brokers hitting validation issues and clicking Next without
            moving forward. The interviews explained why: the platform didn&apos;t tell them
            what was wrong or how to fix it. Session replays showed it happening, as brokers
            moved between applicants and went looking for what was missing.
          </p>
        </div>

        <div className="ap-grid-3">
          {findings.map((finding, index) => (
            <article className="ap-card ap-finding" key={finding.title}>
              <p className="ap-finding__index">{index + 1}</p>
              <h3>{finding.title}</h3>
              <p>{finding.body}</p>
            </article>
          ))}
        </div>

        <figure className="ap-shot">
          <div className="ap-shot__frame ap-shot__frame--replay">
            <WebPortalLightbox
              src={assets.replay}
              alt="Datadog session replay of a broker moving through an address history step without realising a second applicant was on the case"
            >
              <img
                src={assets.replay}
                alt="Datadog session replay of a broker moving through an address history step without realising a second applicant was on the case"
              />
            </WebPortalLightbox>
          </div>
          <figcaption className="ap-shot__caption">
            Session replay: Didn&apos;t always realise another applicant was associated with
            the case.
          </figcaption>
        </figure>

        <div className="ap-evidence-ongoing">
          <h3 className="ap-evidence__subhead">Turning analytics into ongoing insights</h3>
          <p className="ap-lede ap-lede--follow">
            I connected Claude to DataDog to analyse the custom dashboards and widgets I had
            created. Every week, Claude generated a report covering key metrics such as
            multiple-applicant cases, DIP errors and completions, average flow duration,
            drop-off points and time spent in multiple-applicant journeys.
          </p>
          <p className="ap-lede ap-lede--follow">
            The reports were automatically added to a shared Confluence page, where I reviewed
            the findings with the Product Manager to identify friction points and improvement
            opportunities.
          </p>
        </div>
      </div>
    </section>
  );
}
