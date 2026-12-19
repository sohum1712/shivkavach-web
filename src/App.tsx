import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PlanFinderSection } from './components/PlanFinderSection';
import { ProcessAndGuidesSection } from './components/ProcessAndGuidesSection';
import { ReelsSection } from './components/ReelsSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LanguageProvider } from './context/LanguageContext';
import { FloatingLanguageToggle } from './components/ui/FloatingLanguageToggle';
import type { InsuranceCategory, LegalSection } from './data/shivkavachData';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<InsuranceCategory>('આરોગ્ય વીમો');
  const [isCategoryHighlighted, setIsCategoryHighlighted] = useState(false);
  const [activeLegalModal, setActiveLegalModal] = useState<LegalSection['id'] | null>(null);
  const highlightTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimeoutRef.current !== null) {
        window.clearTimeout(highlightTimeoutRef.current);
      }
    };
  }, []);

  const handleSelectCategory = useCallback((category: InsuranceCategory) => {
    setSelectedCategory(category);
    setIsCategoryHighlighted(true);
    if (highlightTimeoutRef.current !== null) {
      window.clearTimeout(highlightTimeoutRef.current);
    }
    highlightTimeoutRef.current = window.setTimeout(() => {
      setIsCategoryHighlighted(false);
    }, 1800);
  }, []);

  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body sk-page-enter">
          <Header />
          <main id="top" aria-label="મુખ્ય સામગ્રી" className="flex-1">
            <HeroSection />
            <ServicesSection onSelectCategory={handleSelectCategory} />
            <PlanFinderSection onSelectCategory={handleSelectCategory} />
            <ProcessAndGuidesSection onSelectCategory={handleSelectCategory} />
            <ReelsSection onSelectCategory={handleSelectCategory} />
            <TestimonialsSection />
            <EnquirySection
              selectedCategory={selectedCategory}
              isCategoryHighlighted={isCategoryHighlighted}
              onCategoryChange={setSelectedCategory}
              onOpenLegalModal={setActiveLegalModal}
            />
          </main>
          <Footer
            activeLegalModal={activeLegalModal}
            onOpenLegalModal={setActiveLegalModal}
            onSelectCategory={handleSelectCategory}
          />
          <FloatingLanguageToggle />
        </div>
      </MotionConfig>
    </LanguageProvider>
  );
}
