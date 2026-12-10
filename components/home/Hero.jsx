'use client';
import { useEffect, useRef, useState } from 'react';
import { starters, EMAIL } from '@/lib/chatbot';
import { answer } from '@/lib/match';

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

function withEmail(text) {
  const parts = text.split(EMAIL);
  if (parts.length === 1) return text;
  return parts.flatMap((p, i) => (i ? [<a key={i} href={`mailto:${EMAIL}`}>{EMAIL}</a>, p] : [p]));
}

function Box({ label, tone = '', children, delay = 0 }) {
  return <span className={`bbox ${tone}`} style={{ animationDelay: `${delay}s` }}><span className="blab">{label}</span>{children}</span>;
}

export default function Hero({ name }) {
  const k = useCycle(SKILLS.length, 2600);
  const [q, setQ] = useState('');
  const [chat, setChat] = useState(null);
  const [openQ, setOpenQ] = useState(false);
  const qRef = useRef(null);
  useEffect(() => { if (openQ) qRef.current?.focus(); }, [openQ]);
  const [pos, setPos] = useState(null);
  const ref = useRef(null);

  const ask = (text) => {
    const t = text.trim().slice(0, 300);
    if (!t) return;
    const a = answer(t);
    setChat({ q: t, a: a.answer, next: a.next || starters.slice(0, 3) });
    setQ('');
  };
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

        {!openQ ? (
          <button type="button" className="qopen" aria-expanded="false" aria-controls="heroquery" onClick={() => setOpenQ(true)}>
            <span className="qlab">ask_jenny( )</span><span>Have a question about my work? Ask me</span>
          </button>
        ) : (
        <div className="query" id="heroquery">
          <div className="qhead"><p className="qlab">ask_jenny( )</p><button type="button" className="qclose" aria-label="Close" onClick={() => { setOpenQ(false); }}>×</button></div>
          <form onSubmit={(e) => { e.preventDefault(); ask(q); }}>
            <label htmlFor="heroask" className="sr">Ask about Jenny</label>
            <input id="heroask" ref={qRef} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about my experience, projects or skills" maxLength={300} autoComplete="off" />
            <button type="submit">Ask</button>
          </form>
          {chat && (
            <div className="answer" aria-live="polite">
              <p className="you">{chat.q}</p>
              <p className="bot">{withEmail(chat.a)}</p>
            </div>
          )}
          <div className="sugs2">
            {(chat ? chat.next : starters).slice(0, 4).map((s) => (
              <button key={s} type="button" onClick={() => ask(s)}>{s}</button>
            ))}
          </div>
        </div>
        )}
      </div>
    </header>
  );
}
