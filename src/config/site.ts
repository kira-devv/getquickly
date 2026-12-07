/**
 * Site-wide links. Update these values before going live; nothing else needs to change.
 */
export const SITE = {
  /** Where visitors write to Quickly. Placeholder: replace with Quickly's real address. */
  contactEmail: 'ahmedalaoui@getquickly.app',

  /**
   * Where "Get Started" sends visitors. While there is no app, it scrolls to the services.
   * Set it to your app or waitlist URL (e.g. 'https://app.quickly.ma') when one exists.
   */
  getStartedHref: '#services',

  /**
   * Where "Become a Provider" sends visitors. Defaults to an email to the team;
   * replace with a provider sign-up form URL when you have one.
   */
  becomeProviderHref: '',

  /** Replace with Quickly's real profiles. */
  social: [
    { network: 'Facebook', href: 'https://www.facebook.com/' },
    { network: 'Instagram', href: 'https://www.instagram.com/' },
    { network: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { network: 'X', href: 'https://x.com/' },
  ],
} as const;

export const mailto = (subject: string): string =>
  `mailto:${SITE.contactEmail}?subject=${encodeURIComponent(subject)}`;

export const providerHref = (): string => SITE.becomeProviderHref || mailto('Becoming a Quickly provider');
