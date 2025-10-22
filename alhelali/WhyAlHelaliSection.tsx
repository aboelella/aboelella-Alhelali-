import { useLanguage } from '../contexts/LanguageContext';
import { Award, MapPinned, Shield, TrendingUp, Users, CheckCircle, Building, Handshake } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: { ar: 'سنوات من الخبرة', en: 'Years of Experience' },
    description: { ar: 'خبرة ممتدة في السوق العقاري السعودي', en: 'Extensive experience in the Saudi real estate market' },
  },
  {
    icon: MapPinned,
    title: { ar: 'تغطية شاملة', en: 'Nationwide Coverage' },
    description: { ar: 'مكاتب في جميع مناطق المملكة', en: 'Offices in all regions of the Kingdom' },
  },
  {
    icon: Shield,
    title: { ar: 'امتثال حكومي', en: 'Governmental Compliance' },
    description: { ar: 'معتمدون من الهيئة العامة للعقار', en: 'Certified by the General Real Estate Authority' },
  },
  {
    icon: TrendingUp,
    title: { ar: 'عمليات شفافة', en: 'Transparent Processes' },
    description: { ar: 'شفافية كاملة في جميع معاملاتنا', en: 'Complete transparency in all our transactions' },
  },
  {
    icon: Handshake,
    title: { ar: 'شراكات استراتيجية', en: 'Strategic Partnerships' },
    description: { ar: 'شراكات مع أبرز الجهات المحلية والدولية', en: 'Partnerships with leading local and international entities' },
  },
  {
    icon: Users,
    title: { ar: 'فريق محترف', en: 'Professional Team' },
    description: { ar: 'فريق من المتخصصين ذوي الكفاءة العالية', en: 'Team of highly qualified specialists' },
  },
  {
    icon: CheckCircle,
    title: { ar: 'خدمات متكاملة', en: 'Integrated Services' },
    description: { ar: 'حلول عقارية شاملة تحت سقف واحد', en: 'Comprehensive real estate solutions under one roof' },
  },
  {
    icon: Building,
    title: { ar: 'مشاريع متميزة', en: 'Distinguished Projects' },
    description: { ar: 'محفظة من المشاريع الرائدة في المملكة', en: 'Portfolio of leading projects in the Kingdom' },
  },
];

export function WhyAlHelaliSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-20 bg-brand-navy">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t({ ar: 'لماذا الهلالي؟', en: 'Why Al-Helali?' })}
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            {t({ ar: 'نجمع بين الخبرة والمصداقية لنكون شريككم الموثوق', en: 'We combine experience and credibility to be your trusted partner' })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-lg p-6 hover:bg-white/10 transition-all duration-300 border border-white/10"
              >
                <div className={`flex flex-col ${isRTL ? 'items-end text-right' : 'items-start text-left'}`}>
                  <div className="bg-brand-gold/20 p-3 rounded-lg mb-4">
                    <Icon className="w-8 h-8 text-brand-gold" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {t(feature.title)}
                  </h3>
                  <p className="text-white/70">
                    {t(feature.description)}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
