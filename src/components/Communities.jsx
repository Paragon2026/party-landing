import React from 'react';
import { useTranslation } from '../context/LanguageContext';
import { Icon } from './Icons';

export const KIND_ICONS = { association: 'landmark', venue: 'store', event: 'calendarDays', online: 'globe' };

// One small illustration per convention step, drawn with the app's parchment tokens.
function StepVisual({ index, v }) {
  switch (index) {
    case 0:
      return (
        <div className="sv-join">
          <div className="sv-strong">{v.event}</div>
          <div className="sv-meta"><Icon name="badgeCheck" size={13} color="#1B7F3A" />{v.eventMeta}</div>
          <span className="sv-btn">{v.join}</span>
        </div>
      );
    case 1:
      return (
        <div className="sv-choice">
          <span className="is-on"><Icon name="check" size={13} color="#6E1212" />{v.whole}</span>
          <span><Icon name="clock" size={13} color="#4A3525" />{v.pick}</span>
        </div>
      );
    case 2:
      return (
        <div className="sv-table">
          <div className="sv-strong">{v.table}</div>
          <div className="sv-meta">{v.tableMeta}</div>
          <span className="sv-badge">{v.reserved}</span>
        </div>
      );
    default:
      return (
        <div className="sv-apply">
          <span className="sv-btn">{v.apply}</span>
          <div className="sv-meta">{v.applyMeta}</div>
        </div>
      );
  }
}

export function Communities() {
  const { loc } = useTranslation();
  const t = loc.communities;
  return (
    <section id="communautes" className="band">
      <div className="container">
        <div className="stack section-head">
          <div className="eyebrow">{t.eyebrow}</div>
          <h2 className="h2">{t.title}</h2>
          <p className="lead">{t.lead}</p>
        </div>

        <ul className="kind-list">
          {Object.entries(t.kinds).map(([id, k]) => (
            <li key={id}>
              <div className="seal seal--sm"><Icon name={KIND_ICONS[id]} size={18} color="#FFF8E7" /></div>
              <div>
                <h3 className="kind-name">{k.label}</h3>
                <p>{k.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <details className="more">
          <summary><span>{t.stepsTitle}</span><Icon name="chevronDown" size={20} color="#B85C00" /></summary>
          <ol className="steps">
            {t.steps.map((s, i) => (
              <li key={s.title} className="step">
                <div className="step-visual"><StepVisual index={i} v={t.visuals} /></div>
                <div className="step-num">{i + 1}</div>
                <div className="step-title">{s.title}</div>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="note">{t.noteTicket}</p>
        </details>
        <p className="note">{t.noteAge}</p>
      </div>
    </section>
  );
}
