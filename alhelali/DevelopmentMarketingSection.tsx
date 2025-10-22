import { useLanguage } from '../contexts/LanguageContext';
import { CheckCircle2, Building2, Target } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function DevelopmentMarketingSection() {
  const { t, isRTL } = useLanguage();

  const developmentPoints = [
    { ar: 'تخطيط وتصميم المشاريع العقارية', en: 'Planning and designing real estate projects' },
    { ar: 'إدارة المشاريع من البداية حتى التسليم', en: 'Project management from start to delivery' },
    { ar: 'مشاريع متوافقة مع رؤية 2030', en: 'Projects aligned with Vision 2030' },
    { ar: 'معايير الجودة والاستدامة', en: 'Quality and sustainability standards' },
  ];

  const marketingPoints = [
    { ar: 'استراتيجيات تسويقية مبتكرة', en: 'Innovative marketing strategies' },
    { ar: 'تسويق رقمي متقدم', en: 'Advanced digital marketing' },
    { ar: 'وساطة عقارية معتمدة', en: 'Certified real estate brokerage' },
    { ar: 'قاعدة بيانات واسعة من العملاء', en: 'Extensive client database' },
  ];

  return (
    <section className="py-20 bg-brand-gray">
      <div className="container mx-auto px-4">
        {/* Development Section */}
        <div className={`grid md:grid-cols-2 gap-12 items-center mb-20 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
          <div className={`${isRTL ? 'md:order-2' : ''}`}>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1697977532202-c12c8719594e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjB0b3dlcnN8ZW58MXx8fHwxNzYxMTI0Mzc3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Real Estate Development"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className={`${isRTL ? 'md:order-1 text-right' : 'text-left'}`}>
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-10 h-10 text-brand-gold" />
              <h2 className="text-4xl font-bold text-brand-navy">
                {t({ ar: 'التطوير العقاري', en: 'Real Estate Development' })}
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-6">
              {t({ 
                ar: 'نقدم حلول تطوير عقاري متكاملة تواكب أحدث المعايير العالمية',
                en: 'We provide integrated real estate development solutions that meet the latest international standards'
              })}
            </p>
            <div className="space-y-4">
              {developmentPoints.map((point, index) => (
                <div key={index} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <CheckCircle2 className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{t({ ar: point.ar, en: point.en })}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Marketing Section */}
        <div className={`grid md:grid-cols-2 gap-12 items-center ${isRTL ? 'md:flex-row-reverse' : ''}`}>
          <div className={isRTL ? 'text-right' : 'text-left'}>
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-10 h-10 text-brand-gold" />
              <h2 className="text-4xl font-bold text-brand-navy">
                {t({ ar: 'التسويق والوساطة', en: 'Marketing & Brokerage' })}
              </h2>
            </div>
            <p className="text-xl text-gray-600 mb-6">
              {t({ 
                ar: 'خدمات تسويقية ووساطة احترافية معتمدة من الهيئة العامة للعقار',
                en: 'Professional marketing and brokerage services certified by the General Real Estate Authority'
              })}
            </p>
            <div className="space-y-4">
              {marketingPoints.map((point, index) => (
                <div key={index} className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <CheckCircle2 className="w-6 h-6 text-brand-gold flex-shrink-0 mt-1" />
                  <p className="text-gray-700">{t({ ar: point.ar, en: point.en })}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758448756880-01dbaf85597d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjByZWFsJTIwZXN0YXRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYxMTI0Mzc3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Real Estate Marketing"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
