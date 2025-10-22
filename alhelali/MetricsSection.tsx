import { useLanguage } from '../contexts/LanguageContext';
import { useEffect, useState, useRef } from 'react';

interface Metric {
  value: number;
  label: { ar: string; en: string };
  suffix?: string;
}

const metrics: Metric[] = [
  { value: 500, label: { ar: 'مشروع منجز', en: 'Projects Delivered' }, suffix: '+' },
  { value: 50, label: { ar: 'مدينة مغطاة', en: 'Cities Covered' }, suffix: '+' },
  { value: 10000, label: { ar: 'عميل راضٍ', en: 'Satisfied Clients' }, suffix: '+' },
  { value: 2000, label: { ar: 'أصل مُدار', en: 'Managed Assets' }, suffix: '+' },
];

function Counter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };

    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return (
    <div ref={ref} className="text-5xl md:text-6xl font-bold text-brand-gold">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export function MetricsSection() {
  const { t, isRTL } = useLanguage();

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 ${isRTL ? 'text-right' : 'text-left'} md:text-center`}>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
            {t({ ar: 'إنجازاتنا بالأرقام', en: 'Our Achievements in Numbers' })}
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className={`text-center ${isRTL ? 'text-right' : 'text-left'} md:text-center`}
            >
              <Counter end={metric.value} suffix={metric.suffix} />
              <p className="text-xl text-gray-600 mt-2">
                {t(metric.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
