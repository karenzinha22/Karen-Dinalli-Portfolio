import { useEffect, useState } from 'react';
import { WebPortalLightbox } from '../WebPortal/WebPortalLightbox';
import { assets } from './applicantsAssets';

const designSystemAlt =
  'Design system showcase with existing typefaces, progress steps, and progress bars, plus the Error step, applicant tabs, and applicant tags added for this project.';

function useMobileViewport() {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches,
  );

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  return isMobile;
}

export function ApplicantsDesignSystem() {
  const isMobile = useMobileViewport();

  return (
    <section className="ap-section" aria-labelledby="applicants-system-heading">
      <div className="ap-column ap-stack">
        <div>
          <p className="ap-kicker">7.0 DESIGN SYSTEM</p>
          <h2 id="applicants-system-heading" className="ap-title ap-title--compact">
            Built for consistency across pages, clean handoff, and future iteration.
          </h2>
          <p className="ap-lede">
            The product is built on an established design system, with a shared component
            library and foundations used across the platform.
          </p>
          <p className="ap-lede ap-lede--follow">
            Rather than creating a new system, I extended the existing library with
            project-specific components and variations to support applicant states,
            progress tracking and clearer navigation.
          </p>
        </div>

        <figure className="ap-system-figure">
          <WebPortalLightbox
            src={assets.designSystem}
            lightboxSrc={isMobile ? assets.designSystemMobileZoom : undefined}
            alt={designSystemAlt}
          >
            <picture>
              <source
                media="(max-width: 767px)"
                srcSet={assets.designSystemMobile}
                width={670}
                height={3622}
              />
              <img
                src={assets.designSystem}
                alt={designSystemAlt}
                width={2400}
                height={2376}
              />
            </picture>
          </WebPortalLightbox>
        </figure>

        <aside className="ap-system-ahead">
          <p className="ap-system-ahead__label">Looking ahead</p>
          <p>
            A migration to React is planned for 2027, alongside the transition to a new
            component library. Until then, we extended the existing library with the
            components and states needed for this project, maintaining consistency with
            the current platform.
          </p>
        </aside>
      </div>
    </section>
  );
}
