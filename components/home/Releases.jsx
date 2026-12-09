'use client';
import { useState } from 'react';

export default function Releases({ items }) {
  const [open, setOpen] = useState(0);
  const n = items.length;
  return (
    <ol className="rel">
      {items.map((e, i) => {
        const v = `v${n - i}.0`, on = open === i;
        return (
          <li key={e.org} className={on ? 'on' : ''}>
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              <span className="ver">{v}</span>
              {i === 0 && <span className="latest">latest</span>}
              <span className="org">{e.org.split(',')[0]}</span>
              <span className="rrole">{e.role}</span>
              {e.dates && <span className="rdate">{e.dates}</span>}
            </button>
            {on && (
              <div className="notes">
                <p className="nl">Release notes</p>
                <p>{e.summary}</p>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
