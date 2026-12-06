import { useTranslation } from 'react-i18next';

export default function WhatsAppButton() {
  const { i18n } = useTranslation();
  const lang = i18n.language || 'tr';
  const waPhone = '905394611684';
  const waText = encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً سامر، أود الاستفسار عن تطوير مشروعي الرقمي.'
      : lang === 'en'
      ? 'Hi Samer, I would like to discuss my digital project.'
      : 'Merhaba Samer, dijital projem hakkında görüşmek istiyorum.'
  );

  return (
    <a
      href={`https://wa.me/${waPhone}?text=${waText}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp (+90 539 461 16 84)"
      title="WhatsApp (+90 539 461 16 84)"
      className="fixed bottom-5 right-5 z-[1800] group inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe5d] text-[#050A1C] font-bold px-4 py-3.5 border-2 border-[#050A1C] shadow-[0_12px_30px_rgba(37,211,102,0.42)] transition-transform duration-150 hover:scale-105 active:scale-95"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#050A1C] opacity-55" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#050A1C]" />
      </span>
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.88 11.88 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.86 9.86 0 0 1-1.52-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.44 9.88-9.9 9.88Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.08 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
      </svg>
      <span className="hidden sm:inline ss-mono text-xs uppercase tracking-wider">
        WhatsApp
      </span>
    </a>
  );
}
