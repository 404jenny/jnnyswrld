'use client';
import { useEffect, useState } from 'react';
import { EMAIL } from '@/lib/portfolio';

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

function useHud() {
  const [h, setH] = useState({ fps: 60, ms: 12 });
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setH({ fps: 58 + Math.round(Math.random() * 2), ms: 10 + Math.round(Math.random() * 4) }), 1000);
    return () => clearInterval(t);
  }, []);
  return h;
}

export default function Hero({ name }) {
  const k = useCycle(SKILLS.length, 2600);
  const hud = useHud();
  // Annotation-tool style shortcuts: P jumps to projects, E opens email.
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName) || e.target.isContentEditable) return;
      const key = e.key.toLowerCase();
      if (key === 'p') document.getElementById('portals')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      if (key === 'e') window.location.href = `mailto:${EMAIL}`;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className="hl">
      <div className="wrap hlin">
        <div className="meta"><span>jnnytrng.jpg</span><span>4 objects found</span></div>
        <h1>
          <Box label="person 0.99" delay={0.2}>{name}</Box>{' '}
          <Box label="verb 0.98" tone="sky" delay={0.45}>loves</Box> turning ideas into{' '}
          <Box label={SKILLS[k][1]} delay={0.7}><span key={k} className="swap">{SKILLS[k][0]}</span></Box>
        </h1>
        <p className="avail"><span className="atag">status 1.00</span>Open to AI builder, solutions and enablement roles</p>
        <p className="hlsub">AI builder. I find where AI can make work better, build the solution, and help teams use it. I started out labeling data for AI models. Hover or tap anything to see its label.</p>
        <div className="herobtns">
          <a className="act primary" href="#portals" aria-keyshortcuts="p">See my projects<kbd aria-hidden="true">P</kbd></a>
          <a className="act" href={`mailto:${EMAIL}`} aria-keyshortcuts="e">Email me<kbd aria-hidden="true">E</kbd></a>
        </div>
      </div>
      <div className="hud" aria-hidden="true">
        <div className="wrap hlin hudin">
          <span><i className="live" />live</span>
          <span>model <b>jenny-v6</b></span>
          <span>fps <b>{hud.fps}</b></span>
          <span>latency <b>{hud.ms}ms</b></span>
          <span>objects <b>4</b></span>
          <span className="last">last detection <b>{SKILLS[k][1].split(' ')[0]}: “{SKILLS[k][0]}” {SKILLS[k][1].split(' ')[1]}</b></span>
        </div>
      </div>
    </header>
  );
}
