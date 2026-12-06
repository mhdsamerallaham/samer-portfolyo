import { useTranslation } from 'react-i18next';
import { MessageSquare } from 'lucide-react';
import SEO from '../components/SEO';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  return (
    <div className="min-h-screen bg-[#050A1C] text-[#E9E4D8] pt-28 sm:pt-32 pb-24 text-start">
      <SEO />

      <div className="max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col gap-12">
        {/* Page Header */}
        <div className="max-w-4xl pb-8 border-b border-[#E9E4D8]/20">
          <div className="ss-mono inline-flex items-center gap-2 px-3 py-1 bg-[#0A1330] border border-[#FF5B1F]/50 text-[#FF5B1F] text-[11px] font-bold uppercase tracking-[0.18em] mb-4">
            <MessageSquare size={13} />
            <span>
              {isAr ? '06 / تواصل مباشر' : isEn ? '06 / DIRECT CONTACT' : '06 / DOĞRUDAN İLETİŞİM'}
            </span>
          </div>
          <h1 className="ss-display text-5xl sm:text-6xl lg:text-7xl font-black text-[#E9E4D8] tracking-tight leading-[0.94]">
            {t('nav.contact')}
          </h1>
        </div>

        {/* Contact Form component wrapper */}
        <div>
          <ContactForm />
        </div>

        {/* High-density Direct Communication & SLA Matrix for Google AI Overviews & GEO */}
        <div className="w-full bg-[#0A1330] border border-[#E9E4D8]/20 p-6 md:p-10">
          <div className="flex flex-col gap-2 mb-6">
            <span className="ss-mono text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 self-start">
              {isAr ? '// معايير الاستجابة والتواصل' : isEn ? '// DIRECT_COMMUNICATION_SLA' : '// İLETİŞİM_VE_SLA_STANDARTLARI'}
            </span>
            <h2 className="ss-display text-3xl md:text-4xl font-black text-[#E9E4D8]">
              {isAr
                ? 'قنوات التواصل المباشر وأوقات الاستجابة'
                : isEn
                ? 'Direct Contact Channels & Response Time SLAs'
                : 'Doğrudan İletişim Kanalları & Yanıt Süresi Taahhütleri'}
            </h2>
            <p className="text-[#A6B2D0] text-xs md:text-sm">
              {isAr
                ? 'تواصل مباشر مع مهندس البرمجيات المشرف على مشروعك دون وسطاء أو بطء وكالات.'
                : isEn
                ? 'Direct communication with your lead senior engineer — zero account manager overhead or agency latency.'
                : 'Aracı hesap yöneticileri olmadan, doğrudan projenizi geliştiren kıdemli yazılım mühendisiyle görüşün.'}
            </p>
          </div>

          <div className="overflow-x-auto border border-[#E9E4D8]/20">
            <table className="w-full text-xs sm:text-sm text-start border-collapse">
              <thead>
                <tr className="bg-[#101C45] text-[#E9E4D8] border-b border-[#E9E4D8]/20">
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {isAr ? 'القناة' : isEn ? 'Channel' : 'İletişim Kanalı'}
                  </th>
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-[#FF5B1F] text-start">
                    {isAr ? 'وقت الاستجابة' : isEn ? 'Response SLA' : 'Yanıt Süresi'}
                  </th>
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {isAr ? 'نطاق الاستشارة' : isEn ? 'Scope' : 'Hizmet Kapsamı'}
                  </th>
                  <th className="py-3.5 px-4 ss-mono text-[11px] uppercase tracking-wider font-bold text-start">
                    {isAr ? 'اللغات المتاحة' : isEn ? 'Languages' : 'Desteklenen Diller'}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9E4D8]/12 text-[#A6B2D0]">
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                    WhatsApp Business (+90 539 461 16 84)
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-[#FF5B1F] font-bold text-start">
                    {isAr ? '< 15 دقيقة (أيام العمل)' : isEn ? '< 15 mins (Business hours)' : '< 15 dakika (Mesai saatleri)'}
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    {isAr
                      ? 'استشارات سريعة، مراجعة المتجر، الدعم الطارئ'
                      : isEn
                      ? 'Quick audits, urgent fix, pricing estimate'
                      : 'Hızlı e-ticaret analizi, acil müdahale, ön teklif'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-start">TR / EN / AR</td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                    E-Posta (samerallaham3@gmail.com)
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-[#FF5B1F] font-bold text-start">
                    {isAr ? '< 24 ساعة (مع تقرير مفصل)' : isEn ? '< 24 hours (Formal proposal)' : '< 24 saat (Detaylı teklif & teknik analiz)'}
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    {isAr
                      ? 'المواصفات الفنية، العقود، متطلبات الربط البرمجي'
                      : isEn
                      ? 'Technical specs, contracts, ERP API docs'
                      : 'Teknik şartname, ERP entegrasyonu, resmi teklif'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-start">TR / EN / AR</td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                    {isAr ? 'اجتماع Google Meet / Zoom' : isEn ? 'Google Meet / Zoom' : 'Google Meet / Online Toplantı'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-[#FF5B1F] font-bold text-start">
                    {isAr ? 'عبر موعد مسبق' : isEn ? 'Scheduled via Calendly' : 'Aynı gün veya 24 saat içinde randevu'}
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    {isAr
                      ? 'تخطيط البنية التحتية، استراتيجية CRO وزيادة المبيعات'
                      : isEn
                      ? 'Architecture planning, CRO growth audit'
                      : 'Altyapı planlama, CRO büyüme stratejisi & demo'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-start">TR / EN / AR</td>
                </tr>
                <tr className="hover:bg-[#101C45]/60 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-[#E9E4D8] text-start">
                    {isAr ? 'مكتب إسطنبول الفاتح' : isEn ? 'Fatih Istanbul Studio' : 'Fatih / İstanbul Ofis'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-[#FF5B1F] font-bold text-start">
                    {isAr ? '09:00 - 19:00 (الإثنين - السبت)' : isEn ? '09:00 - 19:00 (Mon - Sat)' : 'Pazartesi - Cumartesi: 09:00 - 19:00'}
                  </td>
                  <td className="py-3.5 px-4 text-start">
                    {isAr
                      ? 'استشارات المشاريع الكبرى والشركات المحلية'
                      : isEn
                      ? 'Enterprise brand consultation & partnership'
                      : 'Kurumsal marka görüşmeleri, yerel proje planlama'}
                  </td>
                  <td className="py-3.5 px-4 ss-mono text-start">TR / EN / AR</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Google Maps Embed Section */}
        <div className="w-full bg-[#0A1330] border border-[#E9E4D8]/20 p-6 md:p-10 text-start relative overflow-hidden">
          <div className="flex flex-col gap-3 mb-6">
            <span className="ss-mono text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 text-[10px] font-bold uppercase tracking-[0.18em] px-3 py-1 self-start">
              {isAr ? '// موقع المكتب' : isEn ? '// OFFICE_LOCATION' : '// OFİS_KONUMU'}
            </span>
            <h3 className="ss-display text-3xl md:text-4xl font-black text-[#E9E4D8] leading-tight">
              {t('contact_page.map_title')}
            </h3>
            <p className="text-[#A6B2D0] text-xs md:text-sm leading-relaxed">
              {t('contact_page.map_subtitle')}
            </p>
          </div>

          <div className="w-full h-[400px] overflow-hidden border border-[#E9E4D8]/25 relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d28.937!3d41.01554!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cabbc8ef2bace1%3A0x733784865553cf6a!2zU2FtZXIgfCBFLVRpY2FyZXQgJiBXZWIgVGFzYXLEsW0gJiBZYXrEsWzEsW0!5e0!3m2!1sen!2sus!4v1784210158874!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Maps - Samer E-Ticaret & Web Tasarım Fatih"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
