import { ArrowRight } from 'lucide-react';
import { CATEGORIES, OTHER_ICON as OtherIcon } from '../data/content';
import { revealDelay } from '../lib/style';
import { Sparkle } from './Sparkle';
import type { Category } from '../types';
import './CategoriesSection.css';

function CategoryCard({ category, index }: { category: Category; index: number }) {
  return (
    <li data-reveal style={revealDelay(index * 80)}>
      <article className={`cat-card ${category.image ? '' : 'cat-card--other'}`}>
        {category.image ? (
          <div className="cat-card__media">
            <img src={category.image} alt={category.imageAlt ?? ''} width={214} height={202} loading="lazy" decoding="async" />
          </div>
        ) : (
          <div className="cat-card__media cat-card__media--icon" aria-hidden="true">
            <OtherIcon size={44} strokeWidth={2.4} fill="currentColor" />
          </div>
        )}
        <div className="cat-card__body">
          <h3 className="cat-card__title">{category.title}</h3>
          <p className="cat-card__examples">{category.examples.join(' · ')}</p>
        </div>
      </article>
    </li>
  );
}

export function CategoriesSection() {
  return (
    <section id="services" className="cats" aria-labelledby="cats-title">
      <div className="cats__inner container">
        <div className="cats__intro" data-reveal>
          <Sparkle className="cats__sparkle" size={48} rotate={-25} />
          <h2 id="cats-title" className="section-title">
            Explore Our
            <br /> Services
          </h2>
          <p>Whatever you need, find the right person to get the job done.</p>
          <a className="btn btn-outline cats__more" href="#how-it-works">
            See How It Works <ArrowRight className="arrow" size={16} aria-hidden="true" />
          </a>
        </div>

        <ul className="cats__grid">
          {CATEGORIES.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}
