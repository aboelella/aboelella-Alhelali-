import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export function JoinForm() {
  const { t, isRTL } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    city: '',
    experience: '',
    cvFile: null as File | null,
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData({ ...formData, cvFile: file });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real implementation, send to jobs@alhelali.com.sa
      console.log('Form data to be sent to jobs@alhelali.com.sa:', formData);
      
      setSubmitStatus('success');
      setFormData({
        name: '',
        mobile: '',
        email: '',
        city: '',
        experience: '',
        cvFile: null,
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
    <section id="join" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className={`max-w-3xl mx-auto ${isRTL ? 'text-right' : 'text-left'}`}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-brand-navy mb-4">
              {t({ ar: 'انضم إلى فريقنا', en: 'Join Our Team' })}
            </h2>
            <p className="text-xl text-gray-600">
              {t({ ar: 'نبحث عن المواهب المتميزة للانضمام إلى عائلة الهلالي', en: 'We are looking for exceptional talents to join the Al-Helali family' })}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-brand-gray rounded-lg shadow-lg p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="join-name">{t({ ar: 'الاسم الكامل', en: 'Full Name' })} *</Label>
                <Input
                  id="join-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={isRTL ? 'text-right' : ''}
                />
              </div>

              <div>
                <Label htmlFor="join-mobile">{t({ ar: 'رقم الجوال', en: 'Mobile' })} *</Label>
                <Input
                  id="join-mobile"
                  type="tel"
                  required
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className={isRTL ? 'text-right' : ''}
                />
              </div>

              <div>
                <Label htmlFor="join-email">{t({ ar: 'البريد الإلكتروني', en: 'Email' })} *</Label>
                <Input
                  id="join-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={isRTL ? 'text-right' : ''}
                />
              </div>

              <div>
                <Label htmlFor="join-city">{t({ ar: 'المدينة', en: 'City' })} *</Label>
                <Input
                  id="join-city"
                  required
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className={isRTL ? 'text-right' : ''}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="join-experience">{t({ ar: 'سنوات الخبرة', en: 'Years of Experience' })} *</Label>
              <Select value={formData.experience} onValueChange={(value) => setFormData({ ...formData, experience: value })}>
                <SelectTrigger className={isRTL ? 'text-right' : ''}>
                  <SelectValue placeholder={t({ ar: 'اختر سنوات الخبرة', en: 'Select Years of Experience' })} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0-1">{t({ ar: 'أقل من سنة', en: 'Less than 1 year' })}</SelectItem>
                  <SelectItem value="1-3">{t({ ar: '1-3 سنوات', en: '1-3 years' })}</SelectItem>
                  <SelectItem value="3-5">{t({ ar: '3-5 سنوات', en: '3-5 years' })}</SelectItem>
                  <SelectItem value="5-10">{t({ ar: '5-10 سنوات', en: '5-10 years' })}</SelectItem>
                  <SelectItem value="10+">{t({ ar: 'أكثر من 10 سنوات', en: '10+ years' })}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="join-cv">{t({ ar: 'السيرة الذاتية (PDF)', en: 'CV (PDF)' })} *</Label>
              <Input
                id="join-cv"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                required
                className={`cursor-pointer ${isRTL ? 'text-right' : ''}`}
              />
              {formData.cvFile && (
                <p className="text-sm text-gray-600 mt-2">
                  {t({ ar: 'الملف المحدد:', en: 'Selected file:' })} {formData.cvFile.name}
                </p>
              )}
            </div>

            {submitStatus === 'success' && (
              <div className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded">
                {t({ ar: 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.', en: 'Your application has been sent successfully! We will contact you soon.' })}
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
              className="w-full bg-brand-navy text-white hover:bg-brand-navy/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? t({ ar: 'جاري الإرسال...', en: 'Sending...' }) : t({ ar: 'إرسال الطلب', en: 'Submit Application' })}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
