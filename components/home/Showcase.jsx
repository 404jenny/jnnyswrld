'use client';
import { useState } from 'react';

const APPS = [
  { id: 'news', name: 'AI Talk', note: 'My AI news feed, filled 3 times a day', label: 'daily 0.98', src: '/news-demo/index.html', page: '/news', color: 'var(--sky)', bg: '#fff' },
  { id: 'command', name: 'jnnyswrld', note: 'The planner I run my life from', label: 'daily 0.97', src: '/command-demo/index.html', page: '/command', color: 'var(--pink)', bg: '#F4ECDD' },
  { id: 'bids', name: 'Bid Reviewer', note: 'An agent that finds the bids worth chasing', src: '/bids-demo/index.html', page: '/bids', color: '#1f5fae', bg: '#f4f7fb', label: 'work 0.97' },
  { id: 'rag', name: 'SharePoint agent', note: 'Answers based on what your role can see', src: '/rag-demo/index.html', page: '/rag', color: '#0f6b5c', bg: '#f6f7f5', label: 'work 0.95' },
  { id: 'prep', name: 'Interview Coach', note: 'Rehearse answers until they sound like you', label: 'daily 0.96', src: '/prep-demo/index.html', page: '/prep', color: 'var(--harbor)', bg: '#173a33' }
];

export default function Showcase() {
  const [on, setOn] = useState(APPS[0].id);
  const app = APPS.find((a) => a.id === on);
  return (
    <div className="show">
      <div className="showtabs" role="tablist" aria-label="Apps">
        {APPS.map((a) => (
          <button key={a.id} data-label={a.label} className="lab" role="tab" aria-selected={a.id === on} aria-controls="showpanel" onClick={() => setOn(a.id)} style={{ '--c': a.color }}>
            <i aria-hidden="true" />
            <b>{a.name}</b>
            <span>{a.note}</span>
          </button>
        ))}
        <a className="showmore" href={app.page}>How I built {app.name}</a>
      </div>
      <div className="showframe" id="showpanel" role="tabpanel">
        <div className="demobar"><i /><i /><i /><span>{app.name}, live demo with sample data</span><a href={app.src} target="_blank" rel="noopener">Full screen ↗</a></div>
        <iframe key={app.id} src={app.src} title={`${app.name} live demo`} loading="lazy" style={{ background: app.bg }} />
      </div>
    </div>
  );
}
