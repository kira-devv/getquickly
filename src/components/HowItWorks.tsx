import { Fragment } from 'react';
import { ArrowRight } from 'lucide-react';
import { STEPS } from '../data/content';
import { Sparkle } from './Sparkle';
import { revealDelay } from '../lib/style';
import './HowItWorks.css';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="how" aria-labelledby="how-title">
      <div className="container">
        <header className="how__header" data-reveal>
          <h2 id="how-title" className="section-title">
            Getting Help Has Never Been Easier
          </h2>
          <p className="section-subtitle">Three simple steps, from looking for help to getting the job done.</p>
        </header>
        <div className="how__wrap">
          <Sparkle className="how__sparkle" size={46} rotate={-25} />
          <ol className="how__steps">
            {STEPS.map(({ number, title, text, icon: Icon }, i) => (
              <Fragment key={number}>
                <li className="step" data-reveal style={revealDelay(i * 160)}>
                  <div className="step__badges">
                    <span className="step__num" aria-hidden="true">
                      {number}
                    </span>
                    <span className="step__icon" aria-hidden="true">
                      <Icon size={30} strokeWidth={2.4} />
                    </span>
                  </div>
                  <h3 className="step__title">
                    <span className="visually-hidden">Step {number}: </span>
                    {title}
                  </h3>
                  <p className="step__text">{text}</p>
                </li>
                {i < STEPS.length - 1 && (
                  <li className="how__arrow" aria-hidden="true" data-reveal style={revealDelay(i * 160 + 90)}>
                    <ArrowRight size={30} strokeWidth={2} />
                  </li>
                )}
              </Fragment>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
