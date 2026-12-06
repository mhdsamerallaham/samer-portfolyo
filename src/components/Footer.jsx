import { useTranslation } from 'react-i18next';
import ShutterFooter from './shutter/ShutterFooter';

export default function Footer() {
  const { i18n } = useTranslation();
  return <ShutterFooter lang={i18n.language || 'tr'} />;
}
