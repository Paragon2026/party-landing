import React from 'react';
import { useTranslation } from '../context/LanguageContext';
import { Icon } from './Icons';

export function Faq() {
  const { loc } = useTranslation();
  const t = loc.faq;
  return (
    <section id="faq" className="container faq">
      <div className="stack" style={{ gap: 14, maxWidth: 640 }}>
        <div className="eyebrow">{t.eyebrow}</div>
        <h2 className="h2">{t.title}</h2>
      </div>
      <div className="faq-grid">
        {t.items.map(({ q, a }) => (
          <details key={q} className="faq-item">
            <summary className="faq-q"><span>{q}</span><Icon name="chevronDown" size={20} color="#B85C00" /></summary>
            <p className="faq-a">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
