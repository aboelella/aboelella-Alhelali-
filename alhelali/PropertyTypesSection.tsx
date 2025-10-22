import { useLanguage } from '../contexts/LanguageContext';
import { Home, Building, Castle, Building2, TreePine, MapPin, Store, House, Palmtree, Warehouse, Hotel, Briefcase, ShoppingBag, ShoppingCart, Users, Users2, DoorClosed, Bed, TowerControl, Fuel, HomeIcon } from 'lucide-react';

const propertyTypes = [
  { icon: Home, label: { ar: 'شقق للإيجار', en: 'Apartments - Rent' } },
  { icon: Home, label: { ar: 'شقق للبيع', en: 'Apartments - Sale' } },
  { icon: Home, label: { ar: 'شقق مفروشة', en: 'Furnished Apartments' } },
  { icon: Building, label: { ar: 'فلل للبيع', en: 'Villas - Sale' } },
  { icon: Building, label: { ar: 'فلل للإيجار', en: 'Villas - Rent' } },
  { icon: Castle, label: { ar: 'قصور للبيع', en: 'Palaces - Sale' } },
  { icon: Building2, label: { ar: 'عمارة سكنية للبيع', en: 'Residential Building - Sale' } },
  { icon: Building2, label: { ar: 'عمارة سكنية للإيجار', en: 'Residential Building - Rent' } },
  { icon: Building2, label: { ar: 'عمارة استثمارية', en: 'Investment Building' } },
  { icon: TreePine, label: { ar: 'مزارع للبيع', en: 'Farms - Sale' } },
  { icon: TreePine, label: { ar: 'مزارع للاستثمار', en: 'Farms - Investment' } },
  { icon: MapPin, label: { ar: 'أراضي للبيع', en: 'Land - Sale' } },
  { icon: MapPin, label: { ar: 'أراضي للإيجار', en: 'Land - Rent' } },
  { icon: MapPin, label: { ar: 'أراضي للاستثمار', en: 'Land - Investment' } },
  { icon: MapPin, label: { ar: 'أراضي خام', en: 'Raw Land' } },
  { icon: Store, label: { ar: 'محلات تجارية للإيجار', en: 'Shops - Rent' } },
  { icon: House, label: { ar: 'دور للبيع', en: 'House - Sale' } },
  { icon: House, label: { ar: 'دور للإيجار', en: 'House - Rent' } },
  { icon: Palmtree, label: { ar: 'استراحات للبيع', en: 'Chalets - Sale' } },
  { icon: Warehouse, label: { ar: 'مستودعات للبيع', en: 'Warehouses - Sale' } },
  { icon: Warehouse, label: { ar: 'مستودعات للإيجار', en: 'Warehouses - Rent' } },
  { icon: Hotel, label: { ar: 'فنادق للبيع', en: 'Hotels - Sale' } },
  { icon: Hotel, label: { ar: 'فنادق للإيجار', en: 'Hotels - Rent' } },
  { icon: Briefcase, label: { ar: 'مكاتب للإيجار', en: 'Offices - Rent' } },
  { icon: ShoppingBag, label: { ar: 'معارض للإيجار', en: 'Showrooms - Rent' } },
  { icon: ShoppingCart, label: { ar: 'مولات للبيع', en: 'Malls - Sale' } },
  { icon: Users, label: { ar: 'مجمعات تجارية', en: 'Commercial Complex' } },
  { icon: Users2, label: { ar: 'كمبوندات', en: 'Compounds' } },
  { icon: DoorClosed, label: { ar: 'غرف للإيجار', en: 'Rooms - Rent' } },
  { icon: Bed, label: { ar: 'استوديو للإيجار', en: 'Studio - Rent' } },
  { icon: TowerControl, label: { ar: 'أبراج للبيع', en: 'Towers - Sale' } },
  { icon: Fuel, label: { ar: 'محطات وقود', en: 'Gas Stations' } },
  { icon: HomeIcon, label: { ar: 'تاون هاوس', en: 'Townhouse' } },
];

export function PropertyTypesSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
            {t({ ar: 'أنواع العقارات', en: 'Property Types' })}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t({ ar: 'نوفر جميع أنواع العقارات لتلبية احتياجاتكم', en: 'We provide all types of properties to meet your needs' })}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {propertyTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <div
                key={index}
                className="group flex flex-col items-center justify-center p-6 bg-brand-gray rounded-lg hover:bg-brand-navy transition-all duration-300 cursor-pointer"
              >
                <Icon className="w-10 h-10 text-brand-gold mb-3 group-hover:scale-110 transition-transform" />
                <p className={`text-sm text-center text-brand-navy group-hover:text-white transition-colors ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t(type.label)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
