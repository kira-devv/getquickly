import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { NAV_LINKS } from '../data/content';
import { SITE } from '../config/site';
import { useActiveSection, useScrolled } from '../hooks/useScrollEffects';
import type { SectionId } from '../types';
import './Navbar.css';

const SECTION_IDS: readonly SectionId[] = ['home', 'services', 'how-it-works', 'about', 'providers', 'contact'];

export function Navbar() {
  const scrolled = useScrolled();
  const [active, selectSection] = useActiveSection(SECTION_IDS);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    const onResize = () => window.innerWidth > 960 && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  // "Services" stays highlighted while reading How It Works, which belongs to it.
  const current: SectionId = active === 'how-it-works' ? 'services' : active;

  const linkProps = (target: SectionId) => ({
    href: `#${target}`,
    'aria-current': current === target ? ('true' as const) : undefined,
    onClick: () => {
      selectSection(target);
      setMobileOpen(false);
    },
  });

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${mobileOpen ? 'is-mobile-open' : ''}`}>
      <nav className="nav__inner container" aria-label="Main">
        <a href="#home" className="nav__brand" aria-label="Quickly, back to top" onClick={() => selectSection('home')}>
          <Logo />
        </a>

        <ul className="nav__links">
          {NAV_LINKS.map((link) => (
            <li key={link.target}>
              <a className={`nav__link ${current === link.target ? 'is-active' : ''}`} {...linkProps(link.target)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <a className="btn btn-primary nav__cta" href={SITE.getStartedHref}>
            Get Started
          </a>
          <button
            type="button"
            className="nav__icon-btn nav__burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className="nav__mobile" hidden={!mobileOpen}>
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.target}>
              <a className={current === link.target ? 'is-active' : undefined} {...linkProps(link.target)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn btn-primary nav__mobile-cta" href={SITE.getStartedHref} onClick={() => setMobileOpen(false)}>
          Get Started
        </a>
      </div>
    </header>
  );
}
