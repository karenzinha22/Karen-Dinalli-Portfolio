import { H, Label } from './WebPortalPrimitives';
import { assets } from './webportalAssets';

export function WebPortalContext() {
  return (
    <section className="wp-section" aria-labelledby="wp-context-heading">
      <div className="page-container">
        <Label>1.0 · CONTEXT</Label>
        <div className="wp-split">
          <div>
            <h2 id="wp-context-heading" className="wp-h2">
              What is the Web Portal?
            </h2>
            <p className="wp-body">
              The Ohpen Platform is the central workspace where different teams interact,
              collaborate, and manage their daily operations. It connects{' '}
              <H>front office, middle office, and back office</H> users within a single
              environment, making it a critical touchpoint for multiple user journeys.
            </p>
          </div>
          <div className="wp-stack">
            <article className="wp-card">
              <h3 className="wp-card__title">FRONT OFFICE</h3>
              <p className="wp-body wp-d">
                The platform supports relationship management by giving teams access to client
                information, activity history, and communication tools. The focus here is on{' '}
                <H>clarity, accessibility, and enabling quick, informed interactions</H> with
                clients.
              </p>
              <p className="wp-body wp-m">
                The platform supports relationship management by giving teams access to client
                information, activity history, and communication tools. The focus here is on{' '}
                <H>clarity, accessibility, and enabling quick, informed interactions</H> with
                clients.
              </p>
            </article>
            <article className="wp-card">
              <h3 className="wp-card__title">MIDDLE & BACK OFFICE</h3>
              <p className="wp-body wp-d">
                The platform facilitates more complex workflows such as order processing,
                portfolio management, product handling, valuations, and reporting. These tasks
                require{' '}
                <H>efficient navigation, structured data presentation, and streamlined processes</H>{' '}
                to reduce cognitive load and improve accuracy.
              </p>
              <p className="wp-body wp-m">
                The platform facilitates more complex workflows such as order processing,
                portfolio management, product handling, valuations, and reporting. These tasks
                require{' '}
                <H>efficient navigation, structured data presentation, and streamlined processes</H>{' '}
                to reduce cognitive load and improve accuracy.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WebPortalBand() {
  return (
    <section className="wp-band" aria-label="Design question">
      <div className="page-container">
        <p>
          How might we restructure a complex financial platform to align with user mental
          models and support faster, more reliable workflows?
        </p>
      </div>
    </section>
  );
}

export function WebPortalProblem() {
  return (
    <section className="wp-section" aria-labelledby="wp-problem-heading">
      <div className="page-container">
        <Label>2.0 · PROBLEM</Label>
        <h2 id="wp-problem-heading" className="wp-h2">
          The portal became a bottleneck
        </h2>
        <p className="wp-body">
          A few months ago, Patricia and I were asked to assess the Web Portal, which had
          become a major pain point for users. Despite Ohpen&apos;s positioning as a modern
          banking platform, its main client-facing interface still felt outdated, both
          visually and functionally. The experience no longer reflected the product&apos;s
          vision, affecting usability and the trust we wanted to build with clients.
        </p>

        <ul
          className="wp-gallery wp-gallery--compact"
          aria-label="Legacy Web Portal screens"
          tabIndex={0}
        >
          {assets.problemScreens.map((screen) => (
            <li key={screen.src} className="wp-gallery__card">
              <img src={screen.src} alt={screen.alt} width={1920} height={963} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WebPortalScope() {
  return (
    <section className="wp-section" aria-labelledby="wp-scope-heading">
      <div className="page-container">
        <Label>3.0 · SCOPE & STRATEGY</Label>
        <div className="wp-split">
          <div>
            <h2 id="wp-scope-heading" className="wp-h2">
              Focusing on what matters most
            </h2>
            <p className="wp-body">
              As part of Web Portal 2.0, CAMP focused on{' '}
              <H>redesigning Contact & Account Management</H>, the most used and highest-impact
              area of the platform. CAMP was designed to address approximately{' '}
              <H>37% of advisor clicks</H>, making it the highest-impact opportunity to
              improve the overall experience early on.
            </p>
          </div>
          <div className="wp-stack">
            <article className="wp-card">
              <h3 className="wp-card__title">⚠️ HIGH FRICTION</h3>
              <p className="wp-body">
                Users described it as <strong>slow and complex</strong>
              </p>
            </article>
            <article className="wp-card">
              <h3 className="wp-card__title">📊 HIGH USAGE</h3>
              <p className="wp-body">
                CAMP was designed to address approximately <strong>37% of advisor clicks</strong>
              </p>
            </article>
            <article className="wp-card">
              <h3 className="wp-card__title">💼 BUSINESS CRITICAL</h3>
              <p className="wp-body">
                Impacts <strong>satisfaction & sales conversations</strong>
              </p>
            </article>
          </div>
        </div>

        <article className="wp-dark" style={{ marginTop: '2rem' }}>
          <h3 className="wp-dark__opportunity">DESIGN OPPORTUNITY</h3>
          <p className="wp-dark__opportunity-copy">
            Focusing on <H>Contact & Account Management</H> allowed us to rethink a high-impact,
            high-frequency experience — transforming it from a source of friction into a
            foundation for a more modern, scalable, and user-centered platform.
          </p>
        </article>
      </div>
    </section>
  );
}
