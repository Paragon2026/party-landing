import React from 'react';
import ReactDOM from 'react-dom/client';
import { LanguageProvider, useTranslation } from './context/LanguageContext';
import { usePageMeta } from './usePageMeta';
import { LANDING_URL } from './links';
import { Icon } from './components/Icons';
import { LanguageSwitcher } from './components/Header';
import { Logo } from './components/Logo';
import { Organizers } from './components/Organizers';
import { Footer } from './components/Footer';
import './index.css';
import './phone/phone.css';

/** /landing/organisateurs — the page to send to a club, a bar or a convention. */
function OrganizersPage() {
  const { loc } = useTranslation();
  const t = loc.organizers;
  usePageMeta(t.metaTitle, t.metaDescription);
  return (
    <div style={{ overflow: 'hidden' }}>
      <header className="container header" id="top">
        <Logo size={40} href={LANDING_URL} />
        <div className="header-right">
          <LanguageSwitcher />
          <a className="back-link" href={LANDING_URL}>
            <Icon name="arrowLeft" size={16} color="currentColor" />
            <span>{t.back}</span>
          </a>
        </div>
      </header>
      <main><Organizers /></main>
      <Footer />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <OrganizersPage />
    </LanguageProvider>
  </React.StrictMode>,
);
