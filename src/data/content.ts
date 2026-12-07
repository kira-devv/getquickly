import {
  BadgeDollarSign,
  CalendarClock,
  Compass,
  Handshake,
  LayoutGrid,
  Megaphone,
  MapPin,
  Rocket,
  SlidersHorizontal,
  Sparkles,
  ThumbsUp,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import type { Benefit, Category, SectionId, Step } from '../types';

import homeImg from '../assets/cat-home.webp';
import techImg from '../assets/cat-tech.webp';
import educationImg from '../assets/cat-education.webp';
import paintingImg from '../assets/cat-painting.webp';
import beautyImg from '../assets/cat-beauty.webp';

export const NAV_LINKS: readonly { label: string; target: SectionId }[] = [
  { label: 'Home', target: 'home' },
  { label: 'Services', target: 'services' },
  { label: 'For Providers', target: 'providers' },
  { label: 'About', target: 'about' },
  { label: 'Contact', target: 'contact' },
];

export const CATEGORIES: readonly Category[] = [
  {
    id: 'home',
    title: 'Home Services',
    image: homeImg,
    imageAlt: 'A cosy family house with a tiled roof',
    examples: ['Repairs', 'Plumbing', 'Cleaning'],
  },
  {
    id: 'tech',
    title: 'Tech & IT',
    image: techImg,
    imageAlt: 'An open laptop on a bright desk',
    examples: ['Web design', 'PC repair', 'IT help'],
  },
  {
    id: 'education',
    title: 'Education & Tutoring',
    image: educationImg,
    imageAlt: 'A graduation cap resting on a stack of books',
    examples: ['Tutoring', 'Languages', 'Exam prep'],
  },
  {
    id: 'painting',
    title: 'Painting & Decoration',
    image: paintingImg,
    imageAlt: 'A paint roller with bright yellow paint',
    examples: ['Interior', 'Exterior', 'Decor'],
  },
  {
    id: 'beauty',
    title: 'Beauty & Wellness',
    image: beautyImg,
    imageAlt: 'A set of makeup brushes',
    examples: ['Hair', 'Makeup', 'Fitness'],
  },
  {
    id: 'other',
    title: 'Other Local Services',
    examples: ['Moving', 'Pet care', 'Events'],
  },
];

export const OTHER_ICON = LayoutGrid;

export const HERO_BENEFITS: readonly Benefit[] = [
  { title: 'Fast & Easy', icon: Zap },
  { title: 'Affordable Services', icon: Wallet },
  { title: 'Local Professionals', icon: MapPin },
];

/** Decorative cards floating over the hero photo. No ratings: Quickly has none yet. */
export const HERO_CARDS = [
  { title: 'Handyman Services', subtitle: 'Repairs & fixes', category: 'home', position: 'handyman' },
  { title: 'Web Design & Development', subtitle: 'Sites & apps', category: 'tech', position: 'web' },
  { title: 'Painting Services', subtitle: 'Inside & out', category: 'painting', position: 'painting' },
] as const;

export const STEPS: readonly Step[] = [
  { number: '01', title: 'Discover', text: 'Explore different services and find the skills you need.', icon: Compass },
  { number: '02', title: 'Connect', text: 'Find a suitable service provider and get in touch.', icon: Handshake },
  { number: '03', title: 'Get It Done', text: 'Arrange the service and enjoy a convenient experience.', icon: ThumbsUp },
];

export const WHY_BENEFITS: readonly Benefit[] = [
  { title: 'Easy Access', text: 'Discover different services in one place.', icon: LayoutGrid },
  { title: 'Affordable Solutions', text: 'Find options that match your needs.', icon: BadgeDollarSign },
  { title: 'Skilled Individuals', text: 'Connect with people offering useful skills.', icon: Users },
  { title: 'Flexibility', text: 'Find services that fit your requirements.', icon: SlidersHorizontal },
  { title: 'Opportunities', text: 'Help skilled individuals reach new customers.', icon: Rocket },
];

export const PROVIDER_BENEFITS: readonly Benefit[] = [
  { title: 'Showcase your skills', icon: Sparkles },
  { title: 'Reach customers near you', icon: Megaphone },
  { title: 'Work on your own schedule', icon: CalendarClock },
  { title: 'Earn income from what you know', icon: Wallet },
];
