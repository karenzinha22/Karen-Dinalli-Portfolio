import { Fragment } from 'react';
import { FlowArrow } from './ApplicantsIcons';

const caseFlow = [
  'Case management',
  'Create case',
  'Applicants',
  'Review',
  'Submit',
  'Case summary',
];

const dipSteps = [
  'Personal details',
  'Existing mortgages',
  'Address history',
  'Financial commitments',
  'Current income',
  'Future changes',
];

export function ApplicantsProduct() {
  return (
    <section className="ap-section" aria-labelledby="applicants-product-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">1.0 · UNDERSTANDING THE PRODUCT</p>
          <h2 id="applicants-product-heading" className="ap-title">
            A mortgage journey with more than one person in it
          </h2>
          <p className="ap-lede">
            Broker Portal is where UK mortgage brokers manage customers, cases and
            applications. It supports joint mortgages, so households can combine their
            income, and a case can hold up to four applicants depending on lender policy.
            During case creation and the Decision in Principle (DIP) journey, brokers can
            add applicants using the <strong>+ Add more</strong> option.
          </p>
        </div>

        <div className="ap-card ap-journey">
          <p className="ap-journey__label">Where applicants live in the journey</p>
          <ol className="ap-flow">
            {caseFlow.map((step, index) => (
              <Fragment key={step}>
                {index > 0 && (
                  <li className="ap-flow__arrow" aria-hidden="true">
                    <FlowArrow />
                  </li>
                )}
                <li className={step === 'Applicants' ? 'is-current' : undefined}>{step}</li>
              </Fragment>
            ))}
          </ol>
          <div className="ap-journey__rule" />
          <p className="ap-journey__label">
            Then, inside the DIP, the same questions repeat for <strong>every</strong>{' '}
            applicant across six steps
          </p>
          <ul className="ap-steps">
            {dipSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>

        <div className="ap-split">
          <article className="ap-note ap-note--paper">
            <p className="ap-note__label">The rule</p>
            <h3>
              A step is only considered complete when all mandatory information has been
              provided for every applicant.
            </h3>
            <p>
              The platform handled these rules correctly, but the experience did not make
              them clear.
            </p>
          </article>
          <article className="ap-note ap-note--ink">
            <p className="ap-note__label">The challenge</p>
            <h3>
              How could we help brokers understand that every applicant needs to be
              completed, and make missing information easier to identify throughout the
              journey?
            </h3>
          </article>
        </div>
      </div>
    </section>
  );
}
