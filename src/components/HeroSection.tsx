import { Laptop, PaintRoller, Wrench } from 'lucide-react';
import { HERO_BENEFITS, HERO_CARDS } from '../data/content';
import { Sparkle } from './Sparkle';
import heroImg from '../assets/hero-woman.webp';
import './HeroSection.css';

const CARD_ICONS = { handyman: Wrench, web: Laptop, painting: PaintRoller } as const;

export function HeroSection() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <svg className="hero__blob" viewBox="0 0 800 640" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="heroBlob" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#dcfce7" />
            <stop offset="1" stopColor="#bbf0cc" />
          </linearGradient>
        </defs>
        <path
          d="M210 0h590v560c-60 40-150 70-250 52-90-16-130-80-230-70-60 6-110 40-170 30C70 556 20 480 60 400 110 300 60 220 110 130 140 76 170 30 210 0Z"
          fill="url(#heroBlob)"
          opacity="0.75"
        />
      </svg>

      <div className="hero__inner container">
        <div className="hero__content">
          <h1 id="hero-title" className="hero__title">
            <span className="hero__line">Need a Service?</span>
            <span className="hero__line hero__line--2">
              Find It. Book It. <span className="hero__brand">Quickly.</span>
            </span>
          </h1>
          <p className="hero__desc">
            Connect with skilled local professionals for everyday services, from home repairs to tutoring and technology
            support.
          </p>
          <ul className="hero__benefits">
            {HERO_BENEFITS.map(({ title, icon: Icon }) => (
              <li key={title}>
                <span className="hero__benefit-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.4} />
                </span>
                {title}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__media">
          <div className="hero__frame">
            <img
              src={heroImg}
              alt="Smiling woman in a green sweater finding a local service on her smartphone"
              width={756}
              height={537}
              fetchPriority="high"
              className="hero__img"
            />
            <Sparkle className="hero__sparkle" size={34} rotate={-10} />
            <p className="hero__tagline" aria-hidden="true">
              Your local
              <br />
              service marketplace
            </p>
            {HERO_CARDS.map(({ title, subtitle, position }, i) => {
              const Icon = CARD_ICONS[position];
              return (
                <div
                  key={position}
                  className={`hero-card hero-card--${position}`}
                  style={{ animationDelay: `${0.6 + i * 0.15}s, ${i * 1.3}s` }}
                  aria-hidden="true"
                >
                  <Icon className="hero-card__icon" />
                  <span className="hero-card__text">
                    <strong>{title}</strong>
                    <small>{subtitle}</small>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
