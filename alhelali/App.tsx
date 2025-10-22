import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { ServicesSection } from './components/ServicesSection';
import { PropertyTypesSection } from './components/PropertyTypesSection';
import { WhyAlHelaliSection } from './components/WhyAlHelaliSection';
import { DevelopmentMarketingSection } from './components/DevelopmentMarketingSection';
import { MetricsSection } from './components/MetricsSection';
import { OfficesSection } from './components/OfficesSection';
import { CTASection } from './components/CTASection';
import { RequestPropertyForm } from './components/RequestPropertyForm';
import { JoinForm } from './components/JoinForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSlider />
          <ServicesSection />
          <PropertyTypesSection />
          <WhyAlHelaliSection />
          <DevelopmentMarketingSection />
          <MetricsSection />
          <OfficesSection />
          <CTASection />
          <RequestPropertyForm />
          <JoinForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
