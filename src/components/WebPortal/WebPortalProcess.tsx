import { Tag } from '../Tag/Tag';
import { WebPortalCaseVideo } from './WebPortalCaseVideo';
import { Label } from './WebPortalPrimitives';
import { WebPortalLightbox } from './WebPortalLightbox';
import { assets } from './webportalAssets';

function WebPortalGallery({
  label,
  screens,
}: {
  label: string;
  screens: { src: string; title: string }[];
}) {
  return (
    <ul className="wp-gallery" aria-label={label} tabIndex={0}>
      {screens.map((screen) => (
        <li key={screen.src} className="wp-gallery__card">
          <h3 className="wp-card__title">{screen.title}</h3>
          <img src={screen.src} alt={screen.title} />
        </li>
      ))}
    </ul>
  );
}

export function WebPortalProcess() {
  return (
    <section className="wp-section" aria-labelledby="wp-process-heading">
      <div className="page-container">
        <Label>6.0 · ROADMAP</Label>
        <h2 id="wp-process-heading" className="wp-h2">
          Vision & Hypothesis
        </h2>
        <p className="wp-body">
          Deliver the smallest valuable increment first, then build iteratively. Each phase stands
          on its own with testable value — making sequencing as important as the UX/UI decisions.
        </p>
        <div className="wp-card wp-figure" style={{ marginTop: '1.5rem' }}>
          <WebPortalLightbox
            src={assets.timeline}
            alt="Roadmap Timeline for the Web Portal 2.0 product design work"
          >
            <img src={assets.timeline} alt="Roadmap Timeline for the Web Portal 2.0 product design work" />
          </WebPortalLightbox>
        </div>
      </div>
    </section>
  );
}

export function WebPortalAudit() {
  return (
    <section className="wp-section" aria-labelledby="wp-audit-heading">
      <div className="page-container">
        <Label>8.0 · AUDIT PART 2</Label>
        <div className="wp-split">
          <div>
            <h2 id="wp-audit-heading" className="wp-h2">UX audit of the platform</h2>
            <p className="wp-body">
              Alongside the navigation audit, user research, and card sorting, I also conducted an ongoing UX audit of the platform.
            </p>
          </div>
          <div className="wp-stack">
            <div className="wp-figure">
              <WebPortalLightbox
                src={assets.audit0}
                lightboxSrc={assets.audit3}
                alt="Annotated UX audit of the legacy Web Portal"
              >
                <img src={assets.audit0} alt="Annotated UX audit of the legacy Web Portal" />
              </WebPortalLightbox>
            </div>
            <p className="wp-caption wp-caption--center">
              Too much, without structure — the legacy Web Portal exposes complex workflows
              without clear navigation or context, slowing users down and reducing confidence in
              their actions.
            </p>
          </div>
        </div>

        <div className="wp-split" style={{ marginTop: 'clamp(2.5rem, 6vh, 4rem)' }}>
          <div>
            <h2 className="wp-h2">Exploring different directions</h2>
            <p className="wp-body">
              With a clear understanding of user needs for this first phase, I translated the
              Information Architecture into initial mockups and iterative explorations.
            </p>
            <p className="wp-body">
              These early concepts were designed to test how the new structure would support real
              workflows, allowing us to quickly validate ideas and refine them through
              collaborative workshops with users and stakeholders.
            </p>
          </div>
          <div>
            <div className="wp-figure">
              <WebPortalLightbox
                src={assets.ia}
                alt="Information architecture mockups for dashboard, navigation, search, and client overview"
              >
                <img
                  src={assets.ia}
                  alt="Information architecture mockups for dashboard, navigation, search, and client overview"
                />
              </WebPortalLightbox>
            </div>
            <p className="wp-caption wp-caption--center">
              *Mockups created with Claude, V0, and Lovable. Prompts were developed using ChatGPT,
              enabling us to generate and explore multiple variations of the concept.
            </p>
          </div>
        </div>

        <article className="wp-ai-tools">
          <p className="wp-ai-tools__intro">
            Different tools helped me explore alternative ways of organising and presenting the
            information. Each prototype offered a different approach to the client search
            experience.
          </p>
          <div className="wp-ai-tools__grid">
            <article className="wp-ai-tools__item">
              <p>
                <span className="wp-ai-tools__name">Lovable</span> explored a card-based layout
                focused on simplicity. Search results displayed only the essential client
                information: name, reference, account number and status. This helped me explore a
                cleaner, more lightweight way of presenting search results.
              </p>
            </article>
            <article className="wp-ai-tools__item">
              <p>
                <span className="wp-ai-tools__name">v0</span> introduced a dashboard alongside the
                search experience, providing an overview of clients, alerts, time-related
                information and reviews. Search results were presented in an expandable table,
                allowing users to see the different accounts associated with each client and access
                more detailed information.
              </p>
            </article>
            <article className="wp-ai-tools__item">
              <p>
                <span className="wp-ai-tools__name">Claude</span> explored a similar dashboard
                approach but introduced more flexibility in how search results were displayed. The
                information was organised in a table by default, with the option to switch to a
                card view. This allowed me to explore different ways of balancing information
                density, readability and user preference.
              </p>
            </article>
          </div>
        </article>
      </div>
    </section>
  );
}

export function WebPortalWorkshop() {
  return (
    <section className="wp-section" aria-labelledby="wp-workshop-heading">
      <div className="page-container">
        <Label>9.0 · UX VALIDATION WORKSHOP</Label>
        <div className="wp-workshop">
          <div>
            <h2 id="wp-workshop-heading" className="wp-h2">
              UX Validation & Design Alignment Workshop
            </h2>
            <p className="wp-body">
              We brought key stakeholders together to review research findings, validate user
              needs and discuss the early prototypes for the Web Portal MVP.
            </p>
            <p className="wp-body">
              Two directions were presented for the Clients page. The discussion helped us agree
              on what information belonged in the search experience and what should be part of
              the wider dashboard.
            </p>
          </div>
          <img
            src={assets.meeting}
            alt="Workshop with stakeholders reviewing Web Portal designs around a table"
          />
        </div>

        <div className="wp-options">
          <article className="wp-option wp-option--chosen">
            <div className="wp-option__frame">
              <WebPortalLightbox
                src={assets.option1}
                alt="Option 1 Clients page focused on search and recently searched clients, with results in a table"
              >
                <img
                  src={assets.option1}
                  alt="Option 1 Clients page focused on search and recently searched clients, with results in a table"
                  width={2880}
                  height={2048}
                />
              </WebPortalLightbox>
            </div>
            <div className="wp-option__body">
              <div className="wp-option__heading">
                <h3>Option 1 · Focused client search</h3>
                <Tag variant="colorful" color="green" label="CHOSEN" />
              </div>
              <p>
                A clean Clients page focused on search and recently searched clients, with results
                displayed in a table only when needed.
              </p>
              <p>
                I combined ideas from my Claude and Lovable explorations, but parked the card-based
                view for later, as it required additional development effort.
              </p>
              <p>
                <strong>Why we chose it:</strong> To keep the MVP focused on core functionality,
                reduce implementation complexity and prioritise the essential search experience.
              </p>
            </div>
          </article>

          <article className="wp-option">
            <div className="wp-option__frame">
              <WebPortalLightbox
                src={assets.option2}
                alt="Option 2 Clients page combining search with recent activity and recently searched clients"
              >
                <img
                  src={assets.option2}
                  alt="Option 2 Clients page combining search with recent activity and recently searched clients"
                  width={2880}
                  height={2048}
                />
              </WebPortalLightbox>
            </div>
            <div className="wp-option__body">
              <div className="wp-option__heading">
                <h3>Option 2 · Search and recent activity</h3>
                <Tag variant="colorful" color="red" label="NOT SELECTED" />
              </div>
              <p>
                This direction combined the search area with two additional sections: recent client
                activity and recently searched clients. The results table would appear only after a
                search was performed.
              </p>
              <p>
                The concept was well received by the Product Manager, but we agreed that recent
                activity and client overviews belonged in the Dashboard rather than the Clients
                page. Some ideas explored through v0 were therefore not carried forward.
              </p>
            </div>
          </article>
        </div>

        <div className="wp-options__close">
          <p className="wp-body">
            We agreed to separate client search from dashboard information. Recent activity and
            client overviews moved to the Dashboard, while the Clients page remained focused on
            search.
          </p>
          <p className="wp-body">
            This decision shaped the MVP&apos;s information architecture and helped keep the initial
            scope focused on essential functionality.
          </p>
        </div>
      </div>
    </section>
  );
}

export function WebPortalDesign() {
  return (
    <section className="wp-section" aria-labelledby="wp-design-heading">
      <div className="page-container">
        <Label id="wp-design-heading">10.0 · DESIGN</Label>
        <p className="wp-body">
          Turning insights from user interviews, UX validation, and design alignment into a real
          product.
        </p>

        <h3 className="wp-h3 wp-subhead">Search experience</h3>
        <article className="wp-card wp-outcomes">
          <h3>Intended search benefits</h3>
          <ul>
            <li>Instant client discovery with real-time search results as the user types.</li>
            <li>
              Faster navigation through keyboard shortcuts and full keyboard support for power
              users.
            </li>
            <li>Improved search accuracy with match highlighting.</li>
            <li>Reduced visual clutter by grouping results into clear categories.</li>
            <li>
              A scalable search foundation capable of supporting future entities and products.
            </li>
          </ul>
        </article>
        <WebPortalGallery label="Search experience screens" screens={assets.searchScreens} />

        <div className="wp-design-search">
          <h2 className="wp-h2">A clearer way to find clients</h2>
          <p className="wp-body">
            Discover how the redesigned search experience makes finding clients faster, simpler
            and more intuitive.
          </p>
          <WebPortalCaseVideo
            src={assets.designVideo}
            poster={assets.designVideoPoster}
            label="Client search in the new platform: from the dashboard the user opens Clients, types Ma, sees 8 matching clients with the match highlighted, and expands Emma Johnson to see her accounts."
          />
        </div>
      </div>
    </section>
  );
}
