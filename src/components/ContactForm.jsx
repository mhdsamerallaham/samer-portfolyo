import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  MessageSquare,
  Send,
  CheckCircle,
  RefreshCw,
  AlertTriangle,
  Sparkles,
  Phone,
  Mail,
} from 'lucide-react';

export default function ContactForm() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const location = useLocation();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [platform, setPlatform] = useState('not_sure');
  const [budget, setBudget] = useState('tier1');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorState, setErrorState] = useState(false);

  // Pre-fill preferences from URL query strings
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceParam = params.get('service');

    if (serviceParam) {
      if (serviceParam === 'site-kurulumu') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setPlatform('shopify');
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBudget('tier2');
      } else if (serviceParam === 'optimizasyon') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBudget('tier1');
      } else if (serviceParam === 'stok-depo') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBudget('tier2');
      } else if (serviceParam === 'aylik-yonetim') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setBudget('monthly');
      }

      const localeMessages = {
        tr: `Merhaba Samer, ${t(`services.items.${serviceParam}.title`)} hizmetiniz hakkında görüşmek istiyorum.`,
        en: `Hi Samer, I would like to inquire about your ${t(`services.items.${serviceParam}.title`)} service.`,
        ar: `مرحباً سامر، أود الاستفسار عن خدمة: ${t(`services.items.${serviceParam}.title`)}.`,
      };

      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMessage(localeMessages[i18n.language] || localeMessages['tr']);
    }
  }, [location.search, i18n.language]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorState(false);

    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: 'service_18xug9v',
          template_id: 'template_09f1lha',
          user_id: '50-13_kP15j3mN1YQ',
          template_params: {
            name: name,
            email: email,
            phone: phone,
            website: website,
            platform: platform,
            budget: budget,
            message: message,
          },
        }),
      });

      if (response.ok) {
        setSuccess(true);
        setName('');
        setEmail('');
        setPhone('');
        setWebsite('');
        setMessage('');
      } else {
        setErrorState(true);
      }
    } catch (err) {
      console.error('Form submission network error:', err);
      setErrorState(true);
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppLink = () => {
    const waPhone = '905394611684';
    const waText = encodeURIComponent(t('contact_page.whatsapp_msg'));
    return `https://wa.me/${waPhone}?text=${waText}`;
  };

  const getWhatsAppCustomLink = () => {
    const waPhone = '905394611684';
    const budgetText =
      budget === 'tier1'
        ? '10k-25k TL'
        : budget === 'tier2'
        ? '25k-50k TL'
        : budget === 'tier3'
        ? '50k-100k TL+'
        : 'Aylık Yönetim';
    const platformText = platform === 'shopify' ? 'Shopify' : platform === 'ikas' ? 'İKAS' : 'Belirsiz';
    const msg =
      lang === 'tr'
        ? `Merhaba Samer, ben ${name}. E-ticaret sitem için teklif almak istiyorum. Bütçem: ${budgetText}. Tercih ettiğim altyapı: ${platformText}. E-posta adresim: ${email}. Telefonum: ${phone}. Sitem: ${website || 'Yok'}. Mesajım: ${message}`
        : `Hi Samer, I am ${name}. I would like to get a quote for my e-commerce project. Budget: ${budgetText}. Platform: ${platformText}. Email: ${email}. Phone: ${phone}. Website: ${website || 'None'}. Message: ${message}`;
    return `https://wa.me/${waPhone}?text=${encodeURIComponent(msg)}`;
  };

  const inputClass =
    'w-full px-3.5 py-2.5 bg-[#050A1C] border border-[#E9E4D8]/25 focus:border-[#FF5B1F] focus:outline-none text-sm text-[#E9E4D8] placeholder:text-[#A6B2D0]/60 transition-colors';

  if (success) {
    return (
      <div className="w-full bg-[#0A1330] border border-[#25D366]/60 p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 bg-[#25D366]/15 border border-[#25D366] flex items-center justify-center text-[#25D366] mb-6">
          <CheckCircle size={32} />
        </div>
        <h3 className="ss-display text-3xl font-black text-[#E9E4D8] mb-2">{t('contact_page.success')}</h3>
        <p className="text-[#A6B2D0] text-sm max-w-md mb-6">
          {lang === 'tr'
            ? 'Mesajınız başarıyla iletildi. 24 saat içinde dönüş yapacağım.'
            : 'Your message has been received. I will reply within 24 hours.'}
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="ss-btn-primary px-6 py-3 text-xs cursor-pointer"
        >
          {lang === 'tr' ? 'Yeni Mesaj Gönder' : lang === 'ar' ? 'إرسال رسالة جديدة' : 'Send New Message'}
        </button>
      </div>
    );
  }

  if (errorState) {
    return (
      <div className="w-full bg-[#0A1330] border border-[#FF5B1F] p-8 md:p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 bg-[#FF5B1F]/15 border border-[#FF5B1F] flex items-center justify-center text-[#FF5B1F] mb-6">
          <AlertTriangle size={32} />
        </div>
        <h3 className="ss-display text-2xl md:text-3xl font-black text-[#E9E4D8] mb-2">
          {lang === 'tr' ? 'Bağlantı Bildirimi' : lang === 'ar' ? 'تنبيه الاتصال' : 'Direct Message'}
        </h3>
        <p className="text-[#A6B2D0] text-sm max-w-md leading-relaxed mb-6">
          {lang === 'tr'
            ? 'Form bilgilerinizi doğrudan WhatsApp üzerinden ileterek anında yanıt alabilirsiniz.'
            : 'You can also send your request directly via WhatsApp for an immediate response.'}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a
            href={getWhatsAppCustomLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="ss-btn-primary px-6 py-3 text-xs"
          >
            {lang === 'tr' ? 'WhatsApp ile Gönder' : 'Send via WhatsApp'}
          </a>
          <button
            type="button"
            onClick={() => setErrorState(false)}
            className="ss-btn-ghost px-6 py-3 text-xs cursor-pointer"
          >
            {lang === 'tr' ? 'Tekrar Dene' : 'Try Again'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 bg-[#0A1330] border border-[#E9E4D8]/25 p-6 sm:p-10 lg:p-12 relative text-start">
      {/* Left side details */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-8">
        <div>
          <div className="ss-mono inline-flex items-center gap-1.5 px-3 py-1 bg-[#101C45] border border-[#FF5B1F]/40 text-[#FF5B1F] text-[10px] font-bold uppercase tracking-[0.18em] mb-4">
            <Sparkles size={12} />
            <span>
              {lang === 'tr' ? 'Ücretsiz Proje Analizi' : lang === 'ar' ? 'تحليل مجاني للمشروع' : 'Free Project Audit'}
            </span>
          </div>
          <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8] leading-[0.98] mb-3">
            {t('contact_page.title')}
          </h2>
          <p className="text-[#A6B2D0] text-sm leading-relaxed">{t('contact_page.subtitle')}</p>
        </div>

        <div className="flex flex-col gap-4 border-t border-[#E9E4D8]/15 pt-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#101C45] border border-[#E9E4D8]/20 flex items-center justify-center flex-shrink-0">
              <Mail size={17} className="text-[#FF5B1F]" />
            </div>
            <div>
              <span className="ss-mono text-[10px] font-bold text-[#A6B2D0] uppercase tracking-wider block">
                E-POSTA
              </span>
              <a
                href="mailto:samerallaham3@gmail.com"
                className="text-sm font-bold text-[#E9E4D8] hover:text-[#FF5B1F] transition-colors"
              >
                samerallaham3@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-[#101C45] border border-[#E9E4D8]/20 flex items-center justify-center flex-shrink-0">
              <Phone size={17} className="text-[#FF5B1F]" />
            </div>
            <div>
              <span className="ss-mono text-[10px] font-bold text-[#A6B2D0] uppercase tracking-wider block">
                HIZLI YANIT
              </span>
              <a
                href="tel:+905394611684"
                className="ss-mono text-sm font-bold text-[#E9E4D8] hover:text-[#FF5B1F] transition-colors"
              >
                +90 539 461 16 84
              </a>
            </div>
          </div>

          <div className="pt-2">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="ss-btn-ghost w-full py-3 px-5 text-xs justify-center"
            >
              <MessageSquare size={15} className="text-[#25D366]" />
              <span>{t('contact_page.whatsapp_cta')}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Right side form */}
      <form onSubmit={handleSubmit} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="ss-mono text-[11px] font-bold uppercase tracking-wider text-[#E9E4D8]">
            {t('contact_page.name')} <span className="text-[#FF5B1F]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="ss-mono text-[11px] font-bold uppercase tracking-wider text-[#E9E4D8]">
            {t('contact_page.email')} <span className="text-[#FF5B1F]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="ss-mono text-[11px] font-bold uppercase tracking-wider text-[#E9E4D8]">
            {t('contact_page.phone')} <span className="text-[#FF5B1F]">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-website" className="ss-mono text-[11px] font-bold uppercase tracking-wider text-[#E9E4D8]">
            {t('contact_page.website')}
          </label>
          <input
            id="contact-website"
            type="url"
            placeholder="https://"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-platform" className="ss-mono text-[11px] font-bold uppercase tracking-wider text-[#E9E4D8]">
            {t('contact_page.platform')}
          </label>
          <select
            id="contact-platform"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className={inputClass}
          >
            <option value="shopify" className="bg-[#0A1330] text-[#E9E4D8]">
              {t('contact_page.platform_select.shopify')}
            </option>
            <option value="ikas" className="bg-[#0A1330] text-[#E9E4D8]">
              {t('contact_page.platform_select.ikas')}
            </option>
            <option value="not_sure" className="bg-[#0A1330] text-[#E9E4D8]">
              {t('contact_page.platform_select.not_sure')}
            </option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-budget" className="ss-mono text-[11px] font-bold uppercase tracking-wider text-[#E9E4D8]">
            {t('contact_page.budget')}
          </label>
          <select
            id="contact-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className={inputClass}
          >
            <option value="tier1" className="bg-[#0A1330] text-[#E9E4D8]">
              {t('contact_page.budget_select.tier1')}
            </option>
            <option value="tier2" className="bg-[#0A1330] text-[#E9E4D8]">
              {t('contact_page.budget_select.tier2')}
            </option>
            <option value="tier3" className="bg-[#0A1330] text-[#E9E4D8]">
              {t('contact_page.budget_select.tier3')}
            </option>
            <option value="monthly" className="bg-[#0A1330] text-[#E9E4D8]">
              {t('contact_page.budget_select.monthly')}
            </option>
          </select>
        </div>

        <div className="sm:col-span-2 flex flex-col gap-1.5">
          <label htmlFor="contact-message" className="ss-mono text-[11px] font-bold uppercase tracking-wider text-[#E9E4D8]">
            {t('contact_page.message')} <span className="text-[#FF5B1F]">*</span>
          </label>
          <textarea
            id="contact-message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
            className={`${inputClass} resize-none`}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="ss-btn-primary sm:col-span-2 py-3.5 text-xs justify-center disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-1"
        >
          {loading ? (
            <>
              <RefreshCw size={15} className="animate-spin" />
              <span>{t('contact_page.submitting')}</span>
            </>
          ) : (
            <>
              <Send size={15} />
              <span>{t('contact_page.submit')}</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
