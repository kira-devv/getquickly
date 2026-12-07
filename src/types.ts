import type { LucideIcon } from 'lucide-react';

export type CategoryId = 'home' | 'tech' | 'education' | 'painting' | 'beauty' | 'other';

export type SectionId = 'home' | 'services' | 'how-it-works' | 'about' | 'providers' | 'contact';

export interface Category {
  id: CategoryId;
  title: string;
  /** Imported image URL. "Other Local Services" has no picture and shows an icon tile. */
  image?: string;
  imageAlt?: string;
  /** A few example services, shown on the card. */
  examples: readonly string[];
}

export interface Step {
  number: string;
  title: string;
  text: string;
  icon: LucideIcon;
}

export interface Benefit {
  title: string;
  text?: string;
  icon: LucideIcon;
}

export type PolicyKind = 'privacy' | 'terms';
