import { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Menu, X, Phone, MessageCircle, Globe } from 'lucide-react';

export function Header() {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { ar: 'الرئيسية', en: 'Home', href: '#home' },
    { ar: 'من نحن', en: 'About', href: '#about' },
    { ar: 'خدماتنا', en: 'Services', href: '#services' },
    { ar: 'مكاتبنا', en: 'Offices', href: '#offices' },
    { ar: 'اطلب عقارك', en: 'Request Property', href: '#request' },
    { ar: 'انضم', en: 'Join', href: '#join' },
  ];

  const socialLinks = [
    { name: 'Facebook', url: 'https://facebook.com/alhelalicorp' },
    { name: 'X', url: 'https://x.com/alhelalicorp' },
    { name: 'LinkedIn', url: 'https://linkedin.com/company/alhelalicorp' },
    { name: 'WhatsApp', url: 'https://wa.me/966530005630' },
    { name: 'YouTube', url: 'https://youtube.com/@alhelalicorp' },
    { name: 'Snapchat', url: 'https://snapchat.com/add/alhelalicorp' },
    { name: 'Instagram', url: 'https://instagram.com/alhelalicorp' },
    { name: 'TikTok', url: 'https://tiktok.com/@alhelalicorp' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      {/* Top Bar */}
      <div className="bg-brand-navy text-white py-2">
        <div className="container mx-auto px-4">
          <div className={`flex items-center justify-between text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={`flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <a href="tel:8002444020" className={`flex items-center gap-2 hover:text-brand-gold transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Phone className="w-4 h-4" />
                <span>8002444020</span>
              </a>
              <a href="https://wa.me/966530005630" className={`flex items-center gap-2 hover:text-brand-gold transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}>
                <MessageCircle className="w-4 h-4" />
                <span>+966 530 005 630</span>
              </a>
            </div>
            <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              {socialLinks.slice(0, 5).map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-gold transition-colors"
                  aria-label={social.name}
                >
                  {social.name.charAt(0)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={`${isScrolled ? 'bg-white' : 'bg-white/95 backdrop-blur-sm'} transition-all duration-300`}>
        <div className="container mx-auto px-4">
          <div className={`flex items-center justify-between py-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-brand-navy rounded-lg flex items-center justify-center">
                  <span className="text-brand-gold text-xl font-bold">ا</span>
                </div>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <div className="text-brand-navy font-bold text-lg leading-tight">
                    {isRTL ? 'الهلالي العقارية' : 'Al-Helali'}
                  </div>
                  <div className="text-brand-gold text-xs">
                    {isRTL ? 'للاستثمار والتطوير العقاري' : 'Real Estate Development'}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-brand-navy hover:text-brand-gold transition-colors"
                >
                  {t({ ar: link.ar, en: link.en })}
                </a>
              ))}
            </nav>

            {/* CTA & Language Toggle */}
            <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <Button
                onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
                variant="outline"
                size="sm"
                className="border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white"
              >
                <Globe className="w-4 h-4 mr-2" />
                {language === 'ar' ? 'EN' : 'عربي'}
              </Button>
              <Button
                className="hidden lg:flex bg-brand-gold text-brand-navy hover:bg-brand-gold/90"
                onClick={() => document.getElementById('request')?.scrollIntoView({ behavior: 'smooth' })}
              >
                {t({ ar: 'اطلب عقارك الآن', en: 'Request Property' })}
              </Button>
              <button
                className="lg:hidden text-brand-navy"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-200">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-brand-navy hover:text-brand-gold transition-colors py-2"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t({ ar: link.ar, en: link.en })}
                  </a>
                ))}
                <Button
                  className="bg-brand-gold text-brand-navy hover:bg-brand-gold/90 w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('request')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {t({ ar: 'اطلب عقارك الآن', en: 'Request Property' })}
                </Button>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
