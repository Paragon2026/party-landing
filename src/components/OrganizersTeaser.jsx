import React from 'react';
import { useTranslation } from '../context/LanguageContext';
import { ORGANIZERS_URL } from '../links';
import { Icon } from './Icons';

/** The landing is for players; people who run a community have their own page. */
export function OrganizersTeaser() {
  const { loc } = useTranslation();
  const t = loc.organizers;
  return (
    <section id="organisateurs" className="steward steward--teaser">
      <div className="container teaser">
        <div className="stack teaser-copy">
          <div className="eyebrow">{t.eyebrow}</div>
          <h2 className="h2 teaser-title">{t.teaser.title}</h2>
          <p className="lead">{t.teaser.text}</p>
        </div>
        <a className="btn btn--wax teaser-btn" href={ORGANIZERS_URL}>
          <span>{t.teaser.cta}</span>
          <Icon name="arrowRight" size={18} color="#FFF8E7" />
        </a>
      </div>
    </section>
  );
}
