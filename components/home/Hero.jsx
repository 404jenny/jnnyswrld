'use client';
import { useEffect, useRef, useState } from 'react';
import { ChatIcon } from '@/components/AskJenny';

const SKILLS = [
  ['AI tools', 'skill 0.97'],
  ['productivity tools', 'skill 0.98'],
  ['agents', 'skill 0.96'],
  ['smarter chatbots', 'skill 0.95'],
  ['news feeds', 'project 0.98'],
  ['safe AI rollouts', 'govern 0.97'],
  ['smoother workflows', 'skill 0.95'],
  ['life planners', 'project 0.95'],
  ['role-aware agents', 'skill 0.97'],
  ['training guides', 'enable 0.97'],
  ['AI communities', 'enable 0.96'],
  ['proofs of concept', 'skill 0.96'],
  ['bid reports', 'project 0.96'],
  ['dashboards', 'skill 0.94'],
  ['interview coaches', 'project 0.94'],
  ['browser agents', 'skill 0.94'],
  ['games', 'creative 0.99'],
  ['live demos', 'project 0.97'],
  ['less busywork', 'impact 0.98'],
  ['time saved', 'impact 0.99'],
  ['meaningful work', 'value 0.99']
];

function useCycle(n, ms) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(t);
  }, [n, ms]);
  return i;
}

function Box({ label, tone = '', children, delay = 0 }) {
  return <span className={`bbox ${tone}`} style={{ animationDelay: `${delay}s` }}><span className="blab">{label}</span>{children}</span>;
}

export default function Hero({ name }) {
  const k = useCycle(SKILLS.length, 2600);
  const [pos, setPos] = useState(null);
  const ref = useRef(null);

  const move = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = ref.current.getBoundingClientRect();
    setPos({ x: Math.round(e.clientX - r.left), y: Math.round(e.clientY - r.top) });
  };

  return (
    <header className="hl" ref={ref} onPointerMove={move} onPointerLeave={() => setPos(null)}>
      {pos && (
        <div className="xhair" aria-hidden="true">
          <i className="xv" style={{ left: pos.x }} />
          <i className="xh" style={{ top: pos.y }} />
          <b style={{ left: pos.x + 10, top: pos.y + 10 }}>x {pos.x} y {pos.y}</b>
        </div>
      )}
      <div className="wrap hlin">
        <div className="meta"><span>jnnytrng.jpg</span><span>3 objects found</span></div>
        <h1>
          <Box label="person 0.99" delay={0.2}>{name}</Box>{' '}
          <Box label="verb 0.98" tone="sky" delay={0.45}>loves</Box> turning ideas into{' '}
          <Box label={SKILLS[k][1]} delay={0.7}><span key={k} className="swap">{SKILLS[k][0]}</span></Box>
        </h1>
        <p className="avail"><i aria-hidden="true" />Open to AI solutions and enablement roles</p>
        <p className="hlsub">AI builder. I started out labeling data for AI models, and now I build with AI and help teams use it. Hover or tap anything to see its label.</p>

        <button type="button" className="qopen" onClick={() => window.dispatchEvent(new Event('open-ask'))}>
          <ChatIcon /><span className="qlab">ask_jenny( )</span><span>Have a question about my work? Ask me</span>
        </button>
      </div>
    </header>
  );
}
