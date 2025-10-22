import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function RequestPropertyForm() {
  const { t, isRTL } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    city: '',
    propertyType: '',
    purpose: '',
    budget: '',
    notes: '',
  });

  const cities = [
    { ar: 'الرياض', en: 'Riyadh' },
    { ar: 'جدة', en: 'Jeddah' },
    { ar: 'مكة المكرمة', en: 'Makkah' },
    { ar: 'المدينة المنورة', en: 'Madinah' },
    { ar: 'الدمام', en: 'Dammam' },
    { ar: 'الخبر', en: 'Khobar' },
    { ar: 'الطائف', en: 'Taif' },
  ];

  const propertyTypes = [
    { ar: 'شقة', en: 'Apartment' },
    { ar: 'فيلا', en: 'Villa' },
    { ar: 'أرض', en: 'Land' },
    { ar: 'عمارة', en: 'Building' },
    { ar: 'محل تجاري', en: 'Shop' },
    { ar: 'مكتب', en: 'Office' },
  ];

  const purposes = [
    { ar: 'شراء', en: 'Buy' },
    { ar: 'إيجار', en: 'Rent' },
    { ar: 'استثمار', en: 'Invest' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real implementation, you would send this to sales@alhelali.com.sa
      console.log('Form data to be sent to sales@alhelali.com.sa:', formData);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        mobile: '',
        email: '',
        city: '',
        propertyType: '',
        purpose: '',
        budget: '',
        notes: '',
      });

      setTimeout(() => setSubmitStatus('idle'), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="request" className="py-20 bg-brand-gray">
      <div className="container mx-auto px-4">
        <div className={`max-w-3xl mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
              {t({ ar: 'اطلب عقارك', en: 'Request Property' })}
            </h2>
            <p className="text-xl text-gray-600">
              {t({ ar: 'املأ النموذج وسنتواصل معك في أقرب وقت', en: 'Fill out the form and we will contact you shortly' })}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name">{t({ ar: 'الاسم', en: 'Name' })} *</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={isRTL ? 'text-right' : ''}
                />
              </div>

              <div>
                <Label htmlFor="mobile">{t({ ar: 'رقم الجوال', en: 'Mobile' })} *</Label>
                <Input
                  id="mobile"
                  type="tel"
                  required
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className={isRTL ? 'text-right' : ''}
                />
              </div>

              <div>
                <Label htmlFor="email">{t({ ar: 'البريد الإلكتروني', en: 'Email' })}</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={isRTL ? 'text-right' : ''}
                />
              </div>

              <div>
                <Label htmlFor="city">{t({ ar: 'المدينة', en: 'City' })} *</Label>
                <Select value={formData.city} onValueChange={(value) => setFormData({ ...formData, city: value })}>
                  <SelectTrigger className={isRTL ? 'text-right' : ''}>
                    <SelectValue placeholder={t({ ar: 'اختر المدينة', en: 'Select City' })} />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city, index) => (
                      <SelectItem key={index} value={t(city)}>
                        {t(city)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="propertyType">{t({ ar: 'نوع العقار', en: 'Property Type' })} *</Label>
                <Select value={formData.propertyType} onValueChange={(value) => setFormData({ ...formData, propertyType: value })}>
                  <SelectTrigger className={isRTL ? 'text-right' : ''}>
                    <SelectValue placeholder={t({ ar: 'اختر نوع العقار', en: 'Select Property Type' })} />
                  </SelectTrigger>
                  <SelectContent>
                    {propertyTypes.map((type, index) => (
                      <SelectItem key={index} value={t(type)}>
                        {t(type)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="purpose">{t({ ar: 'الغرض', en: 'Purpose' })} *</Label>
                <Select value={formData.purpose} onValueChange={(value) => setFormData({ ...formData, purpose: value })}>
                  <SelectTrigger className={isRTL ? 'text-right' : ''}>
                    <SelectValue placeholder={t({ ar: 'اختر الغرض', en: 'Select Purpose' })} />
                  </SelectTrigger>
                  <SelectContent>
                    {purposes.map((purpose, index) => (
                      <SelectItem key={index} value={t(purpose)}>
                        {t(purpose)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="budget">{t({ ar: 'الميزانية', en: 'Budget' })}</Label>
              <Input
                id="budget"
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                placeholder={t({ ar: 'مثال: 500,000 ريال', en: 'Example: 500,000 SAR' })}
                className={isRTL ? 'text-right' : ''}
              />
            </div>

            <div>
              <Label htmlFor="notes">{t({ ar: 'ملاحظات إضافية', en: 'Additional Notes' })}</Label>
              <Textarea
                id="notes"
                rows={4}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className={isRTL ? 'text-right' : ''}
              />
            </div>

            {submitStatus === 'success' && (
              <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded">
                {t({ ar: 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.', en: 'Your request has been sent successfully! We will contact you soon.' })}
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded">
                {t({ ar: 'حدث خطأ. يرجى المحاولة مرة أخرى.', en: 'An error occurred. Please try again.' })}
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full bg-brand-gold text-brand-navy hover:bg-brand-gold/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? t({ ar: 'جاري الإرسال...', en: 'Sending...' }) : t({ ar: 'إرسال الطلب', en: 'Submit Request' })}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
