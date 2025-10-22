import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';

export function CTASection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-20 bg-gradient-to-r from-brand-navy to-brand-navy/90 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className={`text-center ${isRTL ? 'text-right' : 'text-left'} md:text-center`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {t({ ar: 'ابدأ طلبك الآن', en: 'Start Your Request Now' })}
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            {t({ 
              ar: 'فريقنا جاهز لمساعدتك في إيجاد العقار المثالي أو تسويق عقارك',
              en: 'Our team is ready to help you find the perfect property or market your property'
            })}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-brand-gold text-brand-navy hover:bg-brand-gold/90 text-lg px-8"
              onClick={() => document.getElementById('request')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t({ ar: 'اطلب عقارك', en: 'Request Property' })}
              {isRTL ? <ArrowLeft className="mr-2 w-5 h-5" /> : <ArrowRight className="ml-2 w-5 h-5" />}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-brand-navy text-lg px-8"
              onClick={() => window.open('https://wa.me/966530005630', '_blank')}
            >
              <MessageCircle className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
              {t({ ar: 'تواصل عبر واتساب', en: 'Contact via WhatsApp' })}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
