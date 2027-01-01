import React, { useRef, useState } from 'react';
import { useTranslation } from '../context/LanguageContext';
import { Bullets } from './Bullets';
import { PhoneFrame } from './PhoneFrame';

const TABS = ['planning', 'sessions', 'meeting', 'chat'];

/** What the app does once the table is found: four tabs, one phone. */
export function TableTabs() {
  const { loc } = useTranslation();
  const [tab, setTab] = useState('planning');
  const buttons = useRef({});
  const t = loc.table;

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = TABS[(TABS.indexOf(tab) + step + TABS.length) % TABS.length];
    setTab(next);
    buttons.current[next]?.focus();
  };

  return (
    <section id="planning" className="container feature split">
      <div>
        <div className="stack section-head">
          <div className="eyebrow">{t.eyebrow}</div>
          <h2 className="h2">{t.title}</h2>
        </div>
        <div className="tabs" role="tablist" aria-label={t.tabsLabel} onKeyDown={onKeyDown}>
          {TABS.map((id) => (
            <button
              key={id}
              ref={(el) => { buttons.current[id] = el; }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={id === tab}
              aria-controls={`panel-${id}`}
              tabIndex={id === tab ? 0 : -1}
              onClick={() => setTab(id)}
            >
              {t.tabs[id]}
            </button>
          ))}
        </div>
        {/* every panel sits in the same cell: changing tab moves nothing below */}
        <div className="tab-panels">
          {TABS.map((id) => (
            <div key={id} role="tabpanel" id={`panel-${id}`} aria-labelledby={`tab-${id}`} className={`stack stack--copy tab-panel${id === tab ? ' is-on' : ''}`}>
              <h3 className="h3 tab-title">{loc[id].title}</h3>
              <p className="lead">{loc[id].lead}</p>
              <Bullets items={loc[id].bullets} />
            </div>
          ))}
        </div>
      </div>
      <div className="center">
        <PhoneFrame key={tab} screen={tab} height={720} />
      </div>
    </section>
  );
}
