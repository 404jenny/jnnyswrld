'use client';
import { useState } from 'react';

export default function Releases({ items }) {
  const [open, setOpen] = useState(0);
  const n = items.length;
  return (
    <ol className="rel">
      <li className="next">
        <a href="#hello">
          <span className="ver">epoch {n + 1}</span>
          <span className="org">Your team</span>
          <span className="rrole">awaiting data<i className="cur" aria-hidden="true" /></span>
        </a>
      </li>
      {items.map((e, i) => {
        const v = `epoch ${n - i}`, on = open === i;
        return (
          <li key={e.org} className={on ? 'on' : ''}>
            <button type="button" aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
              <span className="ver">{v}</span>
              {i === 0 && <span className="latest">latest</span>}
              <span className="org">{e.org.split(',')[0]}</span><span className="done" aria-label="complete">✓</span>
              <span className="rrole">{e.role}</span>
              {e.dates && <span className="rdate">{e.dates}</span>}
            </button>
            {on && (
              <div className="notes">
                <p className="nl">Epoch notes</p>
                <p>{e.summary}</p>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}
