import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Clock, Mail, ArrowUpRight, Building2 } from 'lucide-react';
import { getLocalizedPath } from '../utils/navigation';

export default function FatihLocalSection() {
  const { i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const isEn = lang === 'en';
  const isAr = lang === 'ar';

  return (
    <section className="mb-16 bg-[#0A1330] border border-[#FF5B1F]/40 p-6 sm:p-8 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Local Context */}
        <div className="lg:col-span-7 space-y-4">
          <span className="ss-mono text-[11px] font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1 uppercase tracking-[0.18em] inline-flex items-center gap-1.5">
            <Building2 size={12} />
            {isEn ? 'FATİH, İSTANBUL · LOCAL STUDIO' : isAr ? 'الفاتح، إسطنبول · المكتب المحلي' : 'FATİH, İSTANBUL · YEREL OFİS & YÜZ YÜZE DESTEK'}
          </span>
          <h2 className="ss-display text-3xl sm:text-4xl font-black text-[#E9E4D8] leading-tight">
            {isEn
              ? 'Web Design & E-Commerce Engineering for Fatih, Laleli & Aksaray Businesses'
              : isAr
              ? 'تصميم مواقع ومتاجر إلكترونية لشركات الفاتح ولالالي وأكسراي في إسطنبول'
              : 'Fatih, Laleli, Aksaray ve Eminönü İşletmeleri İçin Web Tasarım ve E-Ticaret'}
          </h2>
          <p className="text-[#A6B2D0] text-sm leading-relaxed">
            {isEn
              ? 'Located right in Akşemsettin, Fatih, Softinity works face-to-face with wholesalers, textile exporters, clinics, restaurants, and retail brands across the Historic Peninsula. We build multilingual (TR / EN / AR) corporate websites, B2B wholesale catalogs, and high-converting Shopify & İKAS stores tailored for both Turkish and Middle East/European export buyers.'
              : isAr
              ? 'من قلب حي أكشمس الدين في الفاتح بإسطنبول، نعمل وجهاً لوجه مع شركات الجملة والتصدير والعيادات والمطاعم والماركات التجارية لبناء مواقع متعددة اللغات (TR / EN / AR) ومتاجر شوبيفاي وإيكاس عالية التحويل.'
              : 'Akşemsettin Mahallesi, Fatih merkezli Softinity olarak Tarihi Yarımada’daki toptancılar, tekstil/giyim ihracatçıları, klinikler, restoranlar ve perakende markalarıyla yüz yüze çalışıyoruz. Türkçe, İngilizce ve Arapça (TR / EN / AR) çok dilli kurumsal web siteleri, B2B toptan katalog sistemleri ve yüksek dönüşümlü Shopify/İKAS e-ticaret mağazalarını doğrudan mühendis ekiple 3–14 gün içinde yayına alıyoruz.'}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to={getLocalizedPath('/e-ticaret-web-tasarim', lang)} className="ss-btn-ghost px-4 py-2 text-xs">
              <span>{isEn ? 'E-Commerce Web Design' : isAr ? 'تصميم المتاجر الإلكترونية' : 'E-Ticaret Web Tasarım'}</span>
              <ArrowUpRight size={13} />
            </Link>
            <Link to={getLocalizedPath('/web-tasarim', lang)} className="ss-btn-ghost px-4 py-2 text-xs">
              <span>{isEn ? 'Corporate Web Design' : isAr ? 'تصميم مواقع الشركات' : 'Kurumsal Web Tasarım'}</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* Verified NAP Card */}
        <div className="lg:col-span-5 bg-[#101C45] border border-[#E9E4D8]/20 p-6 space-y-4">
          <h3 className="ss-mono text-[11px] font-bold text-[#FF5B1F] uppercase tracking-[0.18em] pb-3 border-b border-[#E9E4D8]/15">
            {isEn ? 'VERIFIED NAP & OFFICE INFO' : isAr ? 'بيانات المكتب والتواصل المباشر' : 'DOĞRULANMIŞ OFİS & İLETİŞİM (NAP)'}
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-[#E9E4D8]/90">
            <li className="flex items-start gap-2.5">
              <MapPin size={15} className="text-[#FF5B1F] flex-shrink-0 mt-0.5" />
              <span>Softinity — Samer Allaham · Akşemsettin Mah., 34080 Fatih / İstanbul, Türkiye</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={15} className="text-[#FF5B1F] flex-shrink-0" />
              <a href="tel:+905394611684" className="ss-mono hover:text-[#FF5B1F] transition-colors">
                +90 539 461 16 84
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={15} className="text-[#FF5B1F] flex-shrink-0" />
              <a href="mailto:samerallaham3@gmail.com" className="hover:text-[#FF5B1F] transition-colors">
                samerallaham3@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={15} className="text-[#FF5B1F] flex-shrink-0" />
              <span>
                {isEn ? 'Mon – Sat: 09:00 – 19:00 (TRT)' : isAr ? 'الإثنين – السبت: 09:00 – 19:00' : 'Pazartesi – Cumartesi: 09:00 – 19:00'}
              </span>
            </li>
          </ul>
          <a
            href="https://share.google/IrAWdrTQOMekMNmwh"
            target="_blank"
            rel="noopener noreferrer"
            className="ss-btn-primary w-full py-3 text-xs justify-center"
          >
            <span>{isEn ? 'Open on Google Maps' : isAr ? 'فتح على خرائط جوجل' : 'Google Haritalar’da Gör'}</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
