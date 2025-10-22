import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1758798219572-512a03a60ce0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxSaXlhZGglMjBza3lsaW5lJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2MTEyNDM3N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    title: { ar: 'شركاء في الماضي والحاضر', en: 'Partners in the past and present' },
    subtitle: { ar: 'نبني الثقة من خلال الخبرة والشفافية', en: 'Building trust through experience and transparency' },
  },
  {
    image: 'https://images.unsplash.com/photo-1758448756880-01dbaf85597d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYxMTI0Mzc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: { ar: 'نقود التطوير العقاري في المملكة', en: 'Leading real-estate development in KSA' },
    subtitle: { ar: 'مشاريع متميزة تلبي تطلعات رؤية 2030', en: 'Distinguished projects aligned with Vision 2030' },
  },
  {
    image: 'https://images.unsplash.com/photo-1697977532202-c12c8719594e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjB0b3dlcnN8ZW58MXx8fHwxNzYxMTI0Mzc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    title: { ar: 'استثمر بثقة مع الهلالي', en: 'Invest with confidence' },
    subtitle: { ar: 'حلول عقارية متكاملة من التخطيط إلى التنفيذ', en: 'Comprehensive real estate solutions from planning to execution' },
  },
];

export function HeroSlider() {
  const { t, isRTL } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div id="home" className="relative h-screen w-full overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-brand-navy/70" />
          
          <div className="relative container mx-auto px-4 h-full flex items-center">
            <div className={`max-w-3xl ${isRTL ? 'text-right' : 'text-left'}`}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 animate-fade-in-up">
                {t(slide.title)}
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                {t(slide.subtitle)}
              </p>
              <Button
                size="lg"
                className="bg-brand-gold text-brand-navy hover:bg-brand-gold/90 animate-fade-in-up"
                style={{ animationDelay: '0.4s' }}
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {t({ ar: 'استكشف خدماتنا', en: 'Explore Services' })}
              </Button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'right-4' : 'left-4'} bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all`}
        aria-label="Previous slide"
      >
        {isRTL ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
      </button>
      <button
        onClick={nextSlide}
        className={`absolute top-1/2 -translate-y-1/2 ${isRTL ? 'left-4' : 'right-4'} bg-white/20 hover:bg-white/30 text-white p-3 rounded-full backdrop-blur-sm transition-all`}
        aria-label="Next slide"
      >
        {isRTL ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-brand-gold w-8' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
