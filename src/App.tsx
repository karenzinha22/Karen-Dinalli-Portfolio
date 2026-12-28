import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { WebPortalPage } from './pages/WebPortalPage';
import { MidOfficePage } from './pages/MidOfficePage';
import { ApplicantsPage } from './pages/ApplicantsPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const id = decodeURIComponent(hash.replace(/^#/, ''));
    let cancelled = false;
    let attempts = 0;

    const navbarOffset = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue('--navbar-height')
        .trim();
      const parsed = Number.parseFloat(raw);
      return Number.isFinite(parsed) ? parsed : 80;
    };

    const alignTarget = (target: HTMLElement) => {
      const offset = navbarOffset();
      const top = target.getBoundingClientRect().top;
      if (top < offset) {
        window.scrollBy(0, top - offset);
      }
    };

    const scrollToHash = () => {
      if (cancelled) return;
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView();
        window.requestAnimationFrame(() => {
          if (!cancelled) alignTarget(target);
        });
        window.setTimeout(() => {
          if (!cancelled) alignTarget(target);
        }, 350);
        return;
      }
      if (attempts < 30) {
        attempts += 1;
        window.requestAnimationFrame(scrollToHash);
      }
    };

    scrollToHash();
    return () => {
      cancelled = true;
    };
  }, [pathname, hash]);

  return null;
}

const routerBasename = import.meta.env.BASE_URL.replace(/\/$/, '');

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Karen Dinalli | Product Designer',
  '/projects': 'Projects | Karen Dinalli',
  '/about': 'About | Karen Dinalli',
  '/projects/webportal': 'Karen Dinalli · Product Designer',
  '/projects/midoffice': 'Karen Dinalli · Product Designer',
  '/projects/applicants': 'Karen Dinalli · Product Designer',
};

function RouteTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? 'Page not found · Karen Dinalli';
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <BrowserRouter basename={routerBasename || undefined}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <RouteTitle />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/webportal" element={<WebPortalPage />} />
        <Route path="/projects/midoffice" element={<MidOfficePage />} />
        <Route path="/projects/applicants" element={<ApplicantsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
