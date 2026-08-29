import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CookieBanner } from './components/layout/CookieBanner';
import { WhatsAppBubble } from './components/layout/WhatsAppBubble';
import { HeroCinematic } from './components/hero/HeroCinematic';
import { TrustMarquee } from './components/hero/TrustMarquee';
import { ProcedureShowcase } from './components/procedures/ProcedureShowcase';
import { PromoSpecialBanner } from './components/promo/PromoSpecialBanner';
import { ResultsGallery } from './components/before-after/ResultsGallery';
import { ProtocolQuiz } from './components/simulator/ProtocolQuiz';
import { UnitsLocator } from './components/units/UnitsLocator';
import { TestimonialsCarousel } from './components/testimonials/TestimonialsCarousel';
import { WhyHuffLife } from './components/why/WhyHuffLife';
import { FAQSection } from './components/faq/FAQSection';
import { PrivacyPolicyModal } from './components/legal/PrivacyPolicyModal';
import { LgpdModal } from './components/legal/LgpdModal';
import { ServicePage } from './components/services/ServicePage';
import { Procedure } from './types';

export const App: React.FC = () => {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [lgpdOpen, setLgpdOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Procedure | null>(null);

  const scrollToQuiz = () => {
    setSelectedService(null);
    setTimeout(() => {
      const el = document.getElementById('quiz-protocolo');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleSelectUnit = (_unitId: string) => {
    setSelectedService(null);
    setTimeout(() => {
      const el = document.getElementById('unidades');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleGoHome = () => {
    setSelectedService(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToServices = () => {
    setSelectedService(null);
    setTimeout(() => {
      const el = document.getElementById('procedimentos');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[#06080E] text-slate-100 font-sans selection:bg-gold-500/30 selection:text-gold-200">
      {/* Top Navbar with Dynamic Alternating Header */}
      <Navbar
        onSelectUnit={handleSelectUnit}
        onSelectService={(service) => setSelectedService(service)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenLgpd={() => setLgpdOpen(true)}
        onGoHome={handleGoHome}
      />

      <main>
        {selectedService ? (
          /* Dedicated Service Page View */
          <ServicePage
            service={selectedService}
            onBack={handleGoHome}
            onSelectUnit={handleSelectUnit}
          />
        ) : (
          /* Main Home Landing Page Flow */
          <>
            {/* Cinematic Alternating Hero (Principal, Promoção, Serviços, Localidades) */}
            <HeroCinematic
              onOpenQuiz={scrollToQuiz}
              onOpenServices={scrollToServices}
              onOpenUnits={() => handleSelectUnit('canoas')}
              onSelectService={(service) => setSelectedService(service)}
            />

            {/* Continuous Trust Marquee */}
            <TrustMarquee />

            {/* Catalog of Procedures & Pricing */}
            <ProcedureShowcase />

            {/* Special Promo of the Month */}
            <PromoSpecialBanner />

            {/* Interactive Before & After Showcase + Gallery */}
            <ResultsGallery />

            {/* Beauty Simulator Quiz */}
            <ProtocolQuiz />

            {/* 20 Clinics Locator across Brazil */}
            <UnitsLocator />

            {/* 12 Patient Reviews & Testimonials */}
            <TestimonialsCarousel />

            {/* Why Choose Huff Life */}
            <WhyHuffLife />

            {/* FAQ Accordion */}
            <FAQSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacy={() => setPrivacyOpen(true)}
        onOpenLgpd={() => setLgpdOpen(true)}
      />

      {/* Floating WhatsApp Concierge */}
      <WhatsAppBubble />

      {/* Cookie Consent Banner */}
      <CookieBanner onOpenPrivacy={() => setPrivacyOpen(true)} />

      {/* Legal Modals */}
      <PrivacyPolicyModal isOpen={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <LgpdModal isOpen={lgpdOpen} onClose={() => setLgpdOpen(false)} />
    </div>
  );
};

export default App;
