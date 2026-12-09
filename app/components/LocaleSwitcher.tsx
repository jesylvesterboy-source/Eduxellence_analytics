'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';

export default function LocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <select
      value={locale}
      onChange={(e) => router.replace(pathname, { locale: e.target.value })}
      style={{ padding: '4px 8px', fontSize: '0.8rem', borderRadius: '6px', border: '1px solid rgba(255,255,255,.2)', background: 'rgba(255,255,255,.1)', color: '#fff', cursor: 'pointer' }}
    >
      {routing.locales.map((loc) => (
        <option key={loc} value={loc} style={{ color: '#000' }}>
          {loc === 'en' ? 'English' : loc === 'fr' ? 'Français' : 'Español'}
        </option>
      ))}
    </select>
  );
}