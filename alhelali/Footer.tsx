import { useLanguage } from '../contexts/LanguageContext';
import { Facebook, Twitter, Linkedin, Youtube, Instagram, MessageCircle } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Footer() {
  const { t, isRTL } = useLanguage();

  const quickLinks = [
    { ar: 'عقود الإيجار', en: 'Rental Contracts', href: '#' },
    { ar: 'طلب عقار', en: 'Request Property', href: '#request' },
    { ar: 'طلب تسويق', en: 'Request Marketing', href: '#' },
    { ar: 'طلب إدارة أملاك', en: 'Request Property Management', href: '#' },
    { ar: 'طلب عقد إلكتروني', en: 'Request Electronic Contract', href: '#' },
    { ar: 'التمويل العقاري', en: 'Real Estate Financing', href: '#services' },
    { ar: 'التوظيف', en: 'Employment', href: '#join' },
    { ar: 'برودكاست', en: 'Broadcast', href: '#' },
  ];

  const legalLinks = [
    { ar: 'الشروط والأحكام', en: 'Terms & Conditions', href: '#' },
    { ar: 'سياسة الخصوصية', en: 'Privacy Policy', href: '#' },
  ];

  const services = [
    { ar: 'التسويق العقاري', en: 'Real Estate Marketing' },
    { ar: 'الوساطة العقارية', en: 'Real Estate Brokerage' },
    { ar: 'إدارة الأملاك', en: 'Property Management' },
    { ar: 'التطوير العقاري', en: 'Real Estate Development' },
  ];

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, url: 'https://facebook.com/alhelalicorp' },
    { name: 'X', icon: Twitter, url: 'https://x.com/alhelalicorp' },
    { name: 'LinkedIn', icon: Linkedin, url: 'https://linkedin.com/company/alhelalicorp' },
    { name: 'YouTube', icon: Youtube, url: 'https://youtube.com/@alhelalicorp' },
    { name: 'Instagram', icon: Instagram, url: 'https://instagram.com/alhelalicorp' },
    { name: 'WhatsApp', icon: MessageCircle, url: 'https://wa.me/966530005630' },
  ];

  return (
    <footer className="bg-brand-navy text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-brand-gold rounded-lg flex items-center justify-center">
                <span className="text-brand-navy text-xl font-bold">ا</span>
              </div>
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <div className="text-white font-bold text-lg leading-tight">
                  {isRTL ? 'الهلالي العقارية' : 'Al-Helali'}
                </div>
                <div className="text-brand-gold text-xs">
                  {isRTL ? 'للاستثمار والتطوير العقاري' : 'Real Estate Development'}
                </div>
              </div>
            </div>
            <p className="text-white/80 mb-4">
              {t({ 
                ar: 'شركة رائدة في التطوير والتسويق العقاري في المملكة العربية السعودية',
                en: 'A leading company in real estate development and marketing in Saudi Arabia'
              })}
            </p>
            <div className="space-y-2">
              <p className="flex items-center gap-2">
                <span className="text-brand-gold">📞</span>
                <a href="tel:8002444020" className="hover:text-brand-gold transition-colors">8002444020</a>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-brand-gold">📱</span>
                <a href="https://wa.me/966530005630" className="hover:text-brand-gold transition-colors">+966 530 005 630</a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-brand-gold">
              {t({ ar: 'روابط سريعة', en: 'Quick Links' })}
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-white/80 hover:text-brand-gold transition-colors">
                    {t({ ar: link.ar, en: link.en })}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-brand-gold">
              {t({ ar: 'خدماتنا', en: 'Our Services' })}
            </h3>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a href="#services" className="text-white/80 hover:text-brand-gold transition-colors">
                    {t({ ar: service.ar, en: service.en })}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-brand-gold">
              {t({ ar: 'تواصل معنا', en: 'Connect With Us' })}
            </h3>
            <div className="flex gap-3 mb-6 flex-wrap">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 p-3 rounded-lg hover:bg-brand-gold hover:text-brand-navy transition-all"
                    aria-label={social.name}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
            <div>
              <h4 className="font-bold mb-3">
                {t({ ar: 'شركاؤنا', en: 'Our Partners' })}
              </h4>
              <div className="flex gap-2 flex-wrap">
                <div className="bg-white/10 px-3 py-1 rounded text-xs">Vision 2030</div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs">Ejar</div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs">GREA</div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs">Wafi</div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs">Best Workplace</div>
              </div>
            </div>
          </div>
        </div>

        {/* Legal Links */}
        <div className="border-t border-white/10 pt-6 mb-6">
          <div className={`flex flex-wrap gap-6 justify-center ${isRTL ? 'flex-row-reverse' : ''}`}>
            {legalLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-white/60 hover:text-brand-gold transition-colors text-sm"
              >
                {t({ ar: link.ar, en: link.en })}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-white/60 text-sm">
          <p>
            {t({ 
              ar: `© ${new Date().getFullYear()} شركة الهلالي للاستثمار والتطوير العقاري. جميع الحقوق محفوظة.`,
              en: `© ${new Date().getFullYear()} Al-Helali Company for Investment & Real Estate Development. All rights reserved.`
            })}
          </p>
        </div>
      </div>
    </footer>
  );
}
