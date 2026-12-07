import { useRevealOnScroll } from './hooks/useScrollEffects';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { HowItWorks } from './components/HowItWorks';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ProviderSection } from './components/ProviderSection';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <HeroSection />
        <CategoriesSection />
        <HowItWorks />
        <div className="duo container">
          <WhyChooseUs />
          <ProviderSection />
        </div>
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
