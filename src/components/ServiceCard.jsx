import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Check,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Globe,
  BarChart,
  Settings,
  Code2,
  Cpu,
  Bot,
  Sparkles,
} from 'lucide-react';
import { getLocalizedPath } from '../utils/navigation';

export default function ServiceCard({ serviceKey, serviceData, recommended = false }) {
  const { t, i18n } = useTranslation();

  const slugMap = {
    'site-kurulumu': '/eticaret-site-kurulumu',
    'optimizasyon': '/eticaret-optimizasyon',
    'urun-gorsel': '/urun-gorsel-ve-icerik',
    'stok-depo': '/stok-ve-depo-sistemi',
    'aylik-yonetim': '/aylik-yonetim',
    'web-gelistirme': '/web-sitesi-gelistirme',
    'ozel-yazilim': '/ozel-yazilim-gelistirme',
    'yapay-zeka': '/yapay-zeka-cozumleri',
    'geo-optimizasyon': '/hizmetler/geo-yapay-zeka-optimizasyonu',
  };

  const iconMap = {
    'site-kurulumu': <Globe className="text-[#FF5B1F]" size={20} />,
    'optimizasyon': <Zap className="text-[#FF5B1F]" size={20} />,
    'urun-gorsel': <ShieldCheck className="text-[#FF5B1F]" size={20} />,
    'stok-depo': <Settings className="text-[#FF5B1F]" size={20} />,
    'aylik-yonetim': <BarChart className="text-[#FF5B1F]" size={20} />,
    'web-gelistirme': <Code2 className="text-[#FF5B1F]" size={20} />,
    'ozel-yazilim': <Cpu className="text-[#FF5B1F]" size={20} />,
    'yapay-zeka': <Bot className="text-[#FF5B1F]" size={20} />,
    'geo-optimizasyon': <Sparkles className="text-[#FF5B1F]" size={20} />,
  };

  const rawPath = slugMap[serviceKey] || '/hizmetler';
  const path = getLocalizedPath(rawPath, i18n.language);

  if (!serviceData || typeof serviceData === 'string' || !Array.isArray(serviceData.features)) {
    return null;
  }

  const icon = iconMap[serviceKey] || <Zap className="text-[#FF5B1F]" size={20} />;

  return (
    <div
      className={`group relative bg-[#0A1330] border ${
        recommended
          ? 'border-[#FF5B1F] shadow-[0_0_0_1px_rgba(255,91,31,0.35)]'
          : 'border-[#E9E4D8]/20'
      } p-6 sm:p-7 flex flex-col justify-between hover:border-[#FF5B1F] transition-colors duration-200 text-start min-h-[450px]`}
    >
      {/* Recommended Rail */}
      {recommended && (
        <span className="ss-mono absolute -top-3.5 end-5 inline-flex items-center gap-1.5 px-3 py-1 bg-[#FF5B1F] text-[#050A1C] text-[10px] font-bold tracking-[0.18em] uppercase">
          <Sparkles size={11} />
          {t('services.recommended') || 'ÖNERİLEN'}
        </span>
      )}

      <div>
        {/* Header: Icon & Verified Price */}
        <div className="flex justify-between items-center gap-3 pb-5 mb-5 border-b border-[#E9E4D8]/15">
          <div className="w-11 h-11 bg-[#101C45] border border-[#E9E4D8]/20 flex items-center justify-center flex-shrink-0">
            {icon}
          </div>
          <span className="ss-mono text-xs sm:text-sm font-bold text-[#FF5B1F] bg-[#101C45] border border-[#FF5B1F]/40 px-3 py-1.5 tracking-wide">
            {serviceData.price}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className="ss-display text-2xl sm:text-[1.75rem] font-black text-[#E9E4D8] tracking-tight mb-3 group-hover:text-[#FF5B1F] transition-colors leading-[1.02]">
          {serviceData.title}
        </h3>
        <p className="text-[#A6B2D0] text-sm leading-relaxed mb-6">
          {serviceData.desc}
        </p>

        {/* Deliverables List */}
        <ul className="flex flex-col gap-2.5 mb-8">
          {serviceData.features.slice(0, 3).map((feature, i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-xs sm:text-sm text-[#E9E4D8]/90 leading-snug"
            >
              <span className="w-4 h-4 bg-[#FF5B1F]/15 border border-[#FF5B1F]/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Check className="text-[#FF5B1F]" size={10} strokeWidth={3} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-auto pt-5 border-t border-[#E9E4D8]/15">
        <Link
          to={path}
          className="ss-btn-ghost py-2.5 px-3 text-center text-[11px] justify-center"
        >
          {t('services.cta_card')}
        </Link>
        <a
          href={`https://wa.me/905394611684?text=${encodeURIComponent(
            t('services.cta_whatsapp_msg', { service: serviceData.title })
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="ss-btn-primary py-2.5 px-3 text-center text-[11px] justify-center"
        >
          <span>{t('services.cta_contact')}</span>
          <ArrowUpRight size={13} />
        </a>
      </div>
    </div>
  );
}
