'use client';

import React, { useEffect, useState } from 'react';
import { routing } from '@/i18n/routing';

const selectStyle: React.CSSProperties = {
  padding: '4px 8px',
  fontSize: '0.8rem',
  borderRadius: '6px',
  border: '1px solid rgba(255,255,255,.2)',
  background: 'rgba(255,255,255,.1)',
  color: '#fff',
  cursor: 'pointer',
};

export default function LocaleSwitcher() {
  const [currentLocale, setCurrentLocale] = useState<string>(routing.defaultLocale);

  useEffect(() => {
    const match = window.location.pathname.match(/^\/(en|fr|es)(\/|$)/);
    if (match) {
      setCurrentLocale(match[1]);
    }
  }, []);

  function handleChange(nextLocale: string) {
    setCurrentLocale(nextLocale);
    const { pathname, search } = window.location;
    const stripped = pathname.replace(/^\/(en|fr|es)(?=\/|$)/, '') || '/';
    const targetPath = stripped === '/' ? `/${nextLocale}` : `/${nextLocale}${stripped}`;
    window.location.assign(`${targetPath}${search}`);
  }

  return (
    <select
      aria-label="Language switcher"
      value={currentLocale}
      onChange={(e) => handleChange(e.target.value)}
      style={selectStyle}
    >
      {routing.locales.map((loc) => (
        <option key={loc} value={loc} style={{ color: '#000' }}>
          {loc === 'en' ? 'English' : loc === 'fr' ? 'Français' : 'Español'}
        </option>
      ))}
    </select>
  );
}
