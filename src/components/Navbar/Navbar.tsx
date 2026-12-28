import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router';
import { useScrolled } from '../../hooks/useScrolled';
import './Navbar.css';

type NavItem = {
  label: string;
  to: string;
  id: string;
  end?: boolean;
};

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/', id: 'home', end: true },
  { label: 'Projects', to: '/projects', id: 'projects' },
  { label: 'About', to: '/about', id: 'about' },
];

const BACKGROUND_SELECTOR = 'main, footer, .navbar__inner, .skip-link';

function MenuIcon() {
  return (
    <svg
      className="navbar__menu-icon"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 7H20M4 12H20M4 17H20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      className="navbar__menu-icon"
      width={24}
      height={24}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function getMenuFocusable(panel: HTMLElement) {
  return [
    ...panel.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ].filter((element) => !element.hasAttribute('disabled') && element.tabIndex !== -1);
}

function setBackgroundInert(inert: boolean) {
  document.querySelectorAll(BACKGROUND_SELECTOR).forEach((node) => {
    if (inert) {
      node.setAttribute('inert', '');
    } else {
      node.removeAttribute('inert');
    }
  });
}

export function Navbar() {
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) {
      setBackgroundInert(false);
      return;
    }

    setBackgroundInert(true);

    const focusCloseButton = () => {
      menuCloseRef.current?.focus();
    };
    focusCloseButton();
    const focusFrame = window.requestAnimationFrame(focusCloseButton);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        return;
      }

      if (event.key !== 'Tab' || !menuPanelRef.current) return;

      const focusable = getMenuFocusable(menuPanelRef.current);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && active === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', onKeyDown);
      setBackgroundInert(false);
      menuTriggerRef.current?.focus();
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`navbar${scrolled ? ' navbar--scrolled' : ''}${menuOpen ? ' navbar--menu-open' : ''}`}
      role="banner"
    >
      <div className="page-container navbar__inner">
        <Link
          to="/"
          className="navbar__logo"
          aria-label="Karen Dinalli — Home"
          onClick={closeMenu}
        >
          <img
            src="/images/logo-karen-dinalli.svg"
            alt=""
            className="navbar__logo-image"
            width={157}
            height={14}
          />
        </Link>

        <nav className="navbar__nav navbar__nav--desktop" aria-label="Main navigation">
          <ul className="navbar__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `navbar__link${isActive ? ' navbar__link--active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuTriggerRef}
          type="button"
          className="navbar__menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`navbar__mobile-overlay${menuOpen ? ' navbar__mobile-overlay--open' : ''}`}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      >
        <div
          ref={menuPanelRef}
          className="navbar__mobile-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="page-container navbar__mobile-header">
            <Link
              to="/"
              className="navbar__logo"
              aria-label="Karen Dinalli — Home"
              onClick={closeMenu}
            >
              <img
                src="/images/logo-karen-dinalli.svg"
                alt=""
                className="navbar__logo-image"
                width={157}
                height={14}
              />
            </Link>
            <button
              ref={menuCloseRef}
              type="button"
              className="navbar__menu-toggle"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              <CloseIcon />
            </button>
          </div>

          <nav className="navbar__mobile-nav" aria-label="Mobile navigation">
            <ul className="navbar__mobile-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
                    }
                    onClick={closeMenu}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
