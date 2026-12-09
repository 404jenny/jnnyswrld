'use client';
import { useState } from 'react';

export default function Experience({ items }) {
  const [on, setOn] = useState(0);
  const e = items[on];
  return (
    <div className="xp2">
      <div className="xptabs" role="tablist" aria-label="Companies">
        {items.map((it, i) => (
          <button key={it.org} role="tab" aria-selected={i === on} aria-controls="xppanel" onClick={() => setOn(i)}>{it.org.split(',')[0]}</button>
        ))}
      </div>
      <div className="xppanel spot" id="xppanel" role="tabpanel" key={on}>
        <h3>{e.org}</h3>
        <p className="role">{e.role}</p>
        <p>{e.summary}</p>
      </div>
    </div>
  );
}
