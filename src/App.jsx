import React from 'react';
import { LanguageProvider, useTranslation } from './context/LanguageContext';
import { usePageMeta } from './usePageMeta';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Explorer } from './components/Explorer';
import { TableTabs } from './components/TableTabs';
import { Communities } from './components/Communities';
import { Safety } from './components/Safety';
import { GmSection } from './components/GmSection';
import { OrganizersTeaser } from './components/OrganizersTeaser';
import { Faq } from './components/Faq';
import { FinalCta } from './components/FinalCta';
import { Footer } from './components/Footer';
import { StickyCta } from './components/StickyCta';

function Page() {
  const { loc } = useTranslation();
  usePageMeta(loc.meta.title, loc.meta.description);

  return (
    <div style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="page-glow" />
      <div style={{ position: 'relative' }}>
        <Header />
        <main>
          <Hero />
          <Explorer />
          <TableTabs />
          <Communities />
          <Safety />
          <GmSection />
          <Faq />
          <OrganizersTeaser />
          <FinalCta />
        </main>
        <Footer />
      </div>
      <StickyCta />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}
