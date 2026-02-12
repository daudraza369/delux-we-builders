import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { StatsBar } from '../components/sections/StatsBar';
import { FeaturedServices } from '../components/sections/FeaturedServices';
import { WhyUsSection } from '../components/sections/WhyUsSection';
import { TestimonialSection } from '../components/sections/TestimonialSection';
import { CTASection } from '../components/sections/CTASection';

export function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [hash]);
  return (
    <>
      <HeroSection />
      <StatsBar />
      <FeaturedServices />
      <WhyUsSection />
      <TestimonialSection />
      <CTASection />
    </>
  );
}
