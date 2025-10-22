import { useLanguage } from '../contexts/LanguageContext';
import { MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';

const cities = [
  { ar: 'الرياض', en: 'Riyadh', region: 'central' },
  { ar: 'جدة', en: 'Jeddah', region: 'west' },
  { ar: 'مكة المكرمة', en: 'Makkah', region: 'west' },
  { ar: 'المدينة المنورة', en: 'Madinah', region: 'west' },
  { ar: 'الدمام', en: 'Dammam', region: 'east' },
  { ar: 'الخبر', en: 'Khobar', region: 'east' },
  { ar: 'الأحساء', en: 'Al-Ahsa', region: 'east' },
  { ar: 'الطائف', en: 'Taif', region: 'west' },
  { ar: 'تبوك', en: 'Tabuk', region: 'north' },
  { ar: 'الجوف', en: 'Al-Jouf', region: 'north' },
  { ar: 'حائل', en: 'Hail', region: 'north' },
  { ar: 'القصيم', en: 'Qassim', region: 'central' },
  { ar: 'أبها', en: 'Abha', region: 'south' },
  { ar: 'جازان', en: 'Jizan', region: 'south' },
  { ar: 'نجران', en: 'Najran', region: 'south' },
  { ar: 'الباحة', en: 'Al-Baha', region: 'south' },
  { ar: 'حفر الباطن', en: 'Hafar Al-Batin', region: 'east' },
  { ar: 'عرعر', en: 'Arar', region: 'north' },
  { ar: 'القريات', en: 'Al-Qurayyat', region: 'north' },
];

const regions = [
  { value: 'all', ar: 'جميع المناطق', en: 'All Regions' },
  { value: 'central', ar: 'المنطقة الوسطى', en: 'Central Region' },
  { value: 'west', ar: 'المنطقة الغربية', en: 'Western Region' },
  { value: 'east', ar: 'المنطقة الشرقية', en: 'Eastern Region' },
  { value: 'north', ar: 'المنطقة الشمالية', en: 'Northern Region' },
  { value: 'south', ar: 'المنطقة الجنوبية', en: 'Southern Region' },
];

export function OfficesSection() {
  const { t, isRTL } = useLanguage();
  const [selectedRegion, setSelectedRegion] = useState('all');

  const filteredCities = selectedRegion === 'all' 
    ? cities 
    : cities.filter(city => city.region === selectedRegion);

  return (
    <section id="offices" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
            {t({ ar: 'مكاتبنا', en: 'Our Offices' })}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            {t({ ar: 'نغطي جميع مناطق ومدن المملكة لخدمتكم', en: 'We cover all regions and cities of the Kingdom to serve you' })}
          </p>

          {/* Region Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {regions.map((region) => (
              <Button
                key={region.value}
                variant={selectedRegion === region.value ? 'default' : 'outline'}
                className={selectedRegion === region.value ? 'bg-brand-navy text-white' : 'border-brand-navy text-brand-navy'}
                onClick={() => setSelectedRegion(region.value)}
              >
                {t({ ar: region.ar, en: region.en })}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredCities.map((city, index) => (
            <div
              key={index}
              className="group bg-brand-gray rounded-lg p-6 hover:bg-brand-navy transition-all duration-300 cursor-pointer"
            >
              <div className={`flex flex-col items-center text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                <MapPin className="w-8 h-8 text-brand-gold mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-bold text-brand-navy group-hover:text-white transition-colors">
                  {t({ ar: city.ar, en: city.en })}
                </h3>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-brand-gold/10 rounded-lg px-6 py-4">
            <Phone className="w-6 h-6 text-brand-gold" />
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <p className="text-sm text-gray-600">
                {t({ ar: 'للاستفسار عن أي مكتب', en: 'For inquiries about any office' })}
              </p>
              <a href="tel:8002444020" className="text-xl font-bold text-brand-navy hover:text-brand-gold transition-colors">
                8002444020
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
