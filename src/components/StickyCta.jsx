import React, { useEffect, useState } from 'react';
import { useTranslation } from '../context/LanguageContext';
import { PLAY_STORE_URL } from '../links';
import { Icon } from './Icons';

/** Phones only: the download button, whenever the page's own ones are off screen. */
export function StickyCta() {
  const { loc } = useTranslation();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setShown(visible.size === 0);
    });
    document.querySelectorAll('.hero-actions, #telecharger, .footer').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`sticky-cta${shown ? ' is-on' : ''}`}>
      <a className="btn btn--gold btn--block" href={PLAY_STORE_URL} target="_blank" rel="noreferrer">
        <Icon name="play" size={18} color="#1C140E" />
        <span>{loc.sticky}</span>
      </a>
    </div>
  );
}
