import { ArrowRight } from 'lucide-react';
import { PROVIDER_BENEFITS } from '../data/content';
import { providerHref } from '../config/site';
import { revealDelay } from '../lib/style';
import { Sparkle } from './Sparkle';
import providerImg from '../assets/provider.webp';
import './ProviderSection.css';

export function ProviderSection() {
  return (
    <section id="providers" className="panel provider" aria-labelledby="provider-title" data-reveal style={revealDelay(120)}>
      <div className="provider__content">
        <h2 id="provider-title" className="section-title">
          Turn Your Skills Into Opportunities
        </h2>
        <p className="provider__desc">
          Are you a student, freelancer, or skilled individual? Quickly gives you an opportunity to showcase your
          abilities, connect with potential customers, and earn income from your skills.
        </p>
        <ul className="provider__list">
          {PROVIDER_BENEFITS.map(({ title, icon: Icon }) => (
            <li key={title}>
              <Icon size={18} strokeWidth={2.4} aria-hidden="true" />
              {title}
            </li>
          ))}
        </ul>
        <a className="btn btn-outline provider__cta" href={providerHref()}>
          Become a Provider <ArrowRight className="arrow" size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="provider__media">
        <Sparkle className="provider__sparkle" size={40} rotate={60} />
        <img
          src={providerImg}
          alt="Smiling service provider wearing a green apron, arms crossed"
          width={249}
          height={354}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
