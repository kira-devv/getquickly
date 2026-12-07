import { useRef, useState } from 'react';
import { AtSign, Camera, Globe, Mail, Share2, X } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Logo } from './Logo';
import { SITE, mailto } from '../config/site';
import type { PolicyKind } from '../types';
import './Footer.css';

const YEAR = new Date().getFullYear();

/**
 * Neutral icons stand in for the networks' brand marks.
 * Swap in the official icons from each network's brand resources if you want them.
 */
const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Facebook: Share2,
  Instagram: Camera,
  LinkedIn: Globe,
  X: AtSign,
};

const POLICY_COPY: Record<PolicyKind, { title: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy',
    body: 'Quickly is preparing to launch, and our full privacy policy is being finalized. It will be published here before the platform opens. For any question about your data, write to us.',
  },
  terms: {
    title: 'Terms of Service',
    body: 'Quickly is preparing to launch, and our terms of service are being finalized. They will be published here before the platform opens.',
  },
};

const PAGE_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'For Providers', href: '#providers' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [policy, setPolicy] = useState<PolicyKind>('privacy');

  const openPolicy = (kind: PolicyKind) => {
    setPolicy(kind);
    dialogRef.current?.showModal();
  };

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div className="footer__brand">
          <Logo />
          <p>
            Quickly is a local services marketplace connecting people who need help with skilled individuals,
            freelancers, students and local providers.
          </p>
        </div>

        <nav className="footer__col" aria-label="Footer">
          <h2 className="footer__heading">Explore</h2>
          <ul>
            {PAGE_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__col">
          <h2 className="footer__heading">Legal</h2>
          <ul>
            <li>
              <button type="button" onClick={() => openPolicy('privacy')}>
                Privacy Policy
              </button>
            </li>
            <li>
              <button type="button" onClick={() => openPolicy('terms')}>
                Terms of Service
              </button>
            </li>
          </ul>
        </div>

        <div className="footer__col footer__contact" id="contact">
          <h2 className="footer__heading">Contact</h2>
          <a className="footer__mail" href={mailto('Hello Quickly')}>
            <Mail size={18} aria-hidden="true" />
            {SITE.contactEmail}
          </a>
          <ul className="footer__social" aria-label="Quickly on social media">
            {SITE.social.map(({ network, href }) => {
              const Icon = SOCIAL_ICONS[network] ?? Globe;
              return (
                <li key={network}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Quickly on ${network}`} title={network}>
                    <Icon size={18} strokeWidth={2.2} />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="footer__bottom container">
        <p>© {YEAR} Quickly. All rights reserved.</p>
      </div>

      <svg className="footer__waves" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M0 80c180-50 360-50 540-10s360 60 540 20 270-60 360-40v110H0Z" fill="#e3f7e9" />
        <path d="M0 120c240-40 420-20 620 6s420 30 560 0 200-40 260-30v64H0Z" fill="#cdf1d8" />
      </svg>

      <dialog
        ref={dialogRef}
        className="policy"
        aria-labelledby="policy-title"
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        <div className="policy__panel">
          <div className="policy__head">
            <h2 id="policy-title">{POLICY_COPY[policy].title}</h2>
            <button type="button" className="policy__close" aria-label="Close" onClick={() => dialogRef.current?.close()}>
              <X size={20} />
            </button>
          </div>
          <p>{POLICY_COPY[policy].body}</p>
          <a className="btn btn-primary" href={mailto(POLICY_COPY[policy].title)}>
            <Mail size={18} aria-hidden="true" /> {SITE.contactEmail}
          </a>
        </div>
      </dialog>
    </footer>
  );
}
