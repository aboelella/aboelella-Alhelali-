import { useLanguage } from '../contexts/LanguageContext';
import { Building2, TrendingUp, Settings, ShoppingCart, Wrench, Briefcase, DollarSign, ClipboardList, Hammer, LineChart, UserCheck, Construction } from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: { ar: 'التسويق العقاري', en: 'Real Estate Marketing' },
    description: { ar: 'حلول تسويقية متطورة لعقاراتكم', en: 'Advanced marketing solutions for your properties' },
  },
  {
    icon: Briefcase,
    title: { ar: 'الوساطة العقارية', en: 'Real Estate Brokerage' },
    description: { ar: 'خدمات وساطة احترافية معتمدة', en: 'Certified professional brokerage services' },
  },
  {
    icon: Settings,
    title: { ar: 'إدارة الأملاك', en: 'Property Management' },
    description: { ar: 'إدارة شاملة لعقاراتكم', en: 'Comprehensive management of your properties' },
  },
  {
    icon: ShoppingCart,
    title: { ar: 'البيع والشراء', en: 'Buy & Sell' },
    description: { ar: 'معاملات عقارية آمنة وموثوقة', en: 'Safe and reliable real estate transactions' },
  },
  {
    icon: Wrench,
    title: { ar: 'تشغيل الأملاك', en: 'Property Operations' },
    description: { ar: 'خدمات تشغيل وصيانة متكاملة', en: 'Integrated operation and maintenance services' },
  },
  {
    icon: Building2,
    title: { ar: 'التطوير العقاري', en: 'Real Estate Development' },
    description: { ar: 'مشاريع تطويرية متميزة', en: 'Distinguished development projects' },
  },
  {
    icon: DollarSign,
    title: { ar: 'التمويل العقاري', en: 'Real Estate Financing' },
    description: { ar: 'حلول تمويلية مرنة ومتنوعة', en: 'Flexible and diverse financing solutions' },
  },
  {
    icon: ClipboardList,
    title: { ar: 'إدارة المرافق', en: 'Facilities Management' },
    description: { ar: 'إدارة احترافية للمرافق', en: 'Professional facilities management' },
  },
  {
    icon: Hammer,
    title: { ar: 'المزادات العقارية', en: 'Real Estate Auctions' },
    description: { ar: 'مزادات عقارية منظمة وشفافة', en: 'Organized and transparent real estate auctions' },
  },
  {
    icon: LineChart,
    title: { ar: 'دراسات الجدوى', en: 'Feasibility Studies' },
    description: { ar: 'دراسات دقيقة للمشاريع العقارية', en: 'Accurate studies for real estate projects' },
  },
  {
    icon: UserCheck,
    title: { ar: 'الاستشارات العقارية', en: 'Real Estate Consulting' },
    description: { ar: 'استشارات متخصصة من خبراء', en: 'Specialized consulting from experts' },
  },
  {
    icon: Construction,
    title: { ar: 'المقاولات العامة', en: 'General Contracting' },
    description: { ar: 'تنفيذ مشاريع البناء بجودة عالية', en: 'High-quality construction project execution' },
  },
];

export function ServicesSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section id="services" className="py-20 bg-brand-gray">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
            {t({ ar: 'خدماتنا', en: 'Our Services' })}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t({ ar: 'نقدم مجموعة شاملة من الخدمات العقارية المتميزة', en: 'We offer a comprehensive range of distinguished real estate services' })}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="flex items-start gap-4">
                  <div className="bg-brand-gold/10 p-3 rounded-lg group-hover:bg-brand-gold/20 transition-colors">
                    <Icon className="w-8 h-8 text-brand-gold" />
                  </div>
                  <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <h3 className="text-xl font-bold text-brand-navy mb-2">
                      {t(service.title)}
                    </h3>
                    <p className="text-gray-600">
                      {t(service.description)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
