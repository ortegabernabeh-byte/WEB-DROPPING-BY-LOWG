import React from 'react';
import HeroSection from '../components/HeroSection';
import WhyChooseSection from '../components/WhyChooseSection';
import MethodSection from '../components/MethodSection';
import AboutMeSection from '../components/AboutMeSection';
import ProcessSection from '../components/ProcessSection';
import PlayersMarquee from '../components/PlayersMarquee';
import ReviewsSection from '../components/ReviewsSection';
import PurchaseSection from '../components/PurchaseSection';
import FAQSection from '../components/FAQSection';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <MethodSection />
      <AboutMeSection />
      <ProcessSection />
      <PlayersMarquee />
      <ReviewsSection />
      <PurchaseSection />
      <FAQSection />
    </>
  );
};

export default HomePage;
