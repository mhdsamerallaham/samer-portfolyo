import { ShieldCheck, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function AuthorBox() {
  const { i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const isAr = lang === 'ar';
  const isEn = lang === 'en';

  return (
    <div className="p-5 sm:p-6 bg-[#0A1330] border border-[#E9E4D8]/20 flex flex-col sm:flex-row items-start sm:items-center gap-4 mt-8 text-start">
      <img
        src="/avatar.jpeg"
        width="64"
        height="64"
        loading="lazy"
        decoding="async"
        alt={
          isAr
            ? 'سامر اللحام - خبير تجارة إلكترونية وتطوير برمجيات'
            : isEn
            ? 'Samer Allaham - E-Commerce & Full-Stack Engineer'
            : 'Samer Allaham - E-Ticaret ve Web Geliştirme Uzmanı'
        }
        className="w-16 h-16 border-2 border-[#FF5B1F] object-cover flex-shrink-0"
      />
      <div className="space-y-1.5 flex-grow">
        <div className="flex flex-wrap items-center gap-2">
          <h4 className="ss-display text-lg sm:text-xl font-black text-[#E9E4D8]">
            {isAr
              ? 'الكاتب والخبير التقني: سامر اللحام'
              : isEn
              ? 'Author & Technical Expert: Samer Allaham'
              : 'İçerik Yazarı & Uzman: Samer Allaham'}
          </h4>
          <span className="ss-mono inline-flex items-center gap-1 text-[10px] font-bold bg-[#101C45] text-[#FF5B1F] border border-[#FF5B1F]/40 px-2.5 py-0.5 uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            {isAr
              ? 'خبير معتمد في التجارة الإلكترونية'
              : isEn
              ? 'Verified E-Commerce Specialist'
              : 'Doğrulanmış E-Ticaret Uzmanı'}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[#A6B2D0] leading-relaxed">
          {isAr
            ? 'مهندس برمجيات وخبير نمو التجارة الإلكترونية لمنصتي شوبيفاي وإيكاس. متخصص في تحسين معدل التحويل (CRO) وتكامل واجهات API وسرعة المواقع.'
            : isEn
            ? 'Senior Full-Stack Developer & E-Commerce Growth Engineer specializing in Shopify & İKAS. Expert in conversion rate optimization (CRO), custom API integrations, Core Web Vitals, and AI automation.'
            : 'Shopify & İKAS E-Ticaret Büyüme Uzmanı ve Yazılım Geliştirici. Özel API entegrasyonu, dönüşüm oranı (CRO), sayfa hızı optimizasyonu ve AI otomasyonlarında uzman.'}
        </p>
        <div className="ss-mono flex flex-wrap items-center gap-4 text-xs text-[#FF5B1F] pt-1">
          <a
            href="https://www.linkedin.com/in/samer-allaham-18a784162/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#E9E4D8] font-bold transition-colors"
          >
            LinkedIn <ExternalLink className="w-3 h-3" />
          </a>
          <span className="text-[#E9E4D8]/25">•</span>
          <a
            href="https://github.com/mhdsamerallaham"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-[#E9E4D8] font-bold transition-colors"
          >
            GitHub <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
}
