import React from 'react';
import { Icon } from './Icons';

export function Bullets({ items, checkColor = '#B85C00' }) {
  return (
    <div className="bullets">
      {items.map(([strong, rest]) => (
        <div key={strong} className="bullet">
          <div className="bullet-check"><Icon name="check" size={14} color={checkColor} /></div>
          <p><strong>{strong}</strong>{rest ? ` ${rest}` : ''}</p>
        </div>
      ))}
    </div>
  );
}
