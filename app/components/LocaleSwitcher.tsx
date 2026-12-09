'use client';

import React, { useEffect, useState } from 'react';
import { routing } from '@/i18n/routing';

const wrapStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  padding: '5px 10px',
  background: '#ffffff',
  border: '2px solid var(--gold, #c8960c)',
  borderRadius: '8px',
  boxShadow: '0 1px 4px rgba(0,0,0,.35)',
};

const selectStyle: React.CSSProperties = {
  background: 'transparent',
  color: '#111111',
  border: 'none',
  outline: 'none',
  fontSize: '0.85rem',
  fontWeight: 700,
  cursor: 'pointer',
  fontFamily: 'inherit',
};

const LABELS: Record<string, string> = {
  en: 'English',
  fr: 'Fran\u00e7ais',
  es: 'Espa\u00f1ol',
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
    const { pathname, search, hash } = window.location;
    const stripped = pathname.replace(/^\/(en|fr|es)(?=\/|$)/, '') || '/';
    const targetPath = stripped === '/' ? `/${nextLocale}` : `/${nextLocale}${stripped}`;
    window.location.assign(`${targetPath}${search}${hash}`);
  }

  return (
    <label style={wrapStyle}>
      <span aria-hidden="true" style={{ fontSize: '1rem', lineHeight: 1 }}>
        {'\uD83C\uDF10'}
      </span>
      <select
        aria-label="Language switcher"
        value={currentLocale}
        onChange={(e) => handleChange(e.target.value)}
        style={selectStyle}
      >
        {routing.locales.map((loc) => (
          <option key={loc} value={loc} style={{ color: '#111', background: '#fff' }}>
            {LABELS[loc] ?? loc}
          </option>
        ))}
      </select>
    </label>
  );
}