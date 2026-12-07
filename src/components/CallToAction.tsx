import { ArrowRight } from 'lucide-react';
import { SITE } from '../config/site';
import rocketImg from '../assets/rocket.webp';
import './CallToAction.css';

export function CallToAction() {
  return (
    <section className="cta-wrap container" aria-labelledby="cta-title">
      <div className="cta" data-reveal>
        <svg className="cta__skyline" viewBox="0 0 600 120" preserveAspectRatio="xMaxYMax meet" aria-hidden="true" focusable="false">
          <path
            fill="currentColor"
            d="M0 120V92h22V70h16v22h14V58h20v34h12V80h18V44l10-14 10 14v76h8V66h24v54h10V50h8V34h10v16h8v70h14V74h20v46h10V60h26v60h8V30h6V12h4v18h6v90h12V70h22v50h10V84h16V56h20v64h12V40h10l8-12 8 12h10v80h14V68h24v52h12V88h18V62h16v58h10V48h22v72h14V80h20v40h12V58h18v62h16V76h22v44h14V64h20v56H0Z"
          />
        </svg>
        <img className="cta__rocket" src={rocketImg} alt="" width={213} height={156} loading="lazy" decoding="async" />
        <div className="cta__text">
          <h2 id="cta-title">Ready to Find the Help You Need?</h2>
          <p>Discover Quickly and make finding local services easier.</p>
        </div>
        <a className="btn btn-white cta__btn" href={SITE.getStartedHref}>
          Get Started <ArrowRight className="arrow" size={20} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
