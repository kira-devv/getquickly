import { WHY_BENEFITS } from '../data/content';
import { revealDelay } from '../lib/style';
import { Sparkle } from './Sparkle';
import { WhyIllustration } from './WhyIllustration';
import './WhyChooseUs.css';

export function WhyChooseUs() {
  return (
    <section id="about" className="panel why" aria-labelledby="why-title" data-reveal>
      <div className="why__content">
        <h2 id="why-title" className="section-title">
          Why Choose Quickly?
        </h2>
        <p className="why__desc">We make finding the right help easier, faster, and more accessible.</p>
        <ul className="why__list">
          {WHY_BENEFITS.map(({ title, text, icon: Icon }, i) => (
            <li key={title} data-reveal style={revealDelay(150 + i * 90)}>
              <span className="why__icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2.4} />
              </span>
              <span>
                <strong>{title}</strong>
                <span className="why__text">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="why__media">
        <Sparkle className="why__sparkle" size={42} rotate={-30} />
        <WhyIllustration />
      </div>
    </section>
  );
}
