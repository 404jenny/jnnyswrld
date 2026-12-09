'use client';
import { useEffect, useState } from 'react';
import { prep } from '@/lib/demo-data';

const LIMIT = 120;

export default function PrepDemo() {
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const [practice, setPractice] = useState(null); // question being practiced
  const [left, setLeft] = useState(LIMIT);
  const [reveal, setReveal] = useState(false);
  const list = prep.questions.filter((q) => cat === 'All' || q.cat === cat);

  useEffect(() => {
    if (!practice || left <= 0) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [practice, left]);

  const start = () => {
    const pool = list.filter((q) => q.id !== practice?.id);
    setPractice(pool[Math.floor(Math.random() * pool.length)] || list[0]);
    setLeft(LIMIT);
    setReveal(false);
  };
  const mmss = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;

  return (
    <>
      <div className="toolbar">
        <div className="tabs flat">
          {['All', ...prep.categories].map((c) => (
            <button key={c} className="ttab" aria-current={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        <button className="btn primary" onClick={start}>{practice ? 'Next question' : 'Start practice'}</button>
      </div>

      {practice && (
        <section className="panel practice">
          <div className="kicker"><span>{practice.cat}</span><span className={left <= 20 ? 'hot' : ''}>⏱ {left > 0 ? mmss : "Time's up"}</span></div>
          <h3>{practice.q}</h3>
          {reveal
            ? <ul>{practice.outline.map((o) => <li key={o}>{o}</li>)}</ul>
            : <p className="muted">Answer out loud, then check the outline.</p>}
          <div className="row">
            <button className="btn sm" onClick={() => setReveal((r) => !r)}>{reveal ? 'Hide outline' : 'Show outline'}</button>
            <button className="btn sm" onClick={() => setPractice(null)}>End</button>
          </div>
        </section>
      )}

      <div className="stack">
        {list.map((q) => (
          <article key={q.id} className="panel">
            <button className="qrow" aria-expanded={open === q.id} onClick={() => setOpen(open === q.id ? null : q.id)}>
              <span className="chip">{q.cat}</span>
              <span className="qt">{q.q}</span>
              <span aria-hidden>{open === q.id ? '−' : '+'}</span>
            </button>
            {open === q.id && <ul className="outline">{q.outline.map((o) => <li key={o}>{o}</li>)}</ul>}
          </article>
        ))}
      </div>
    </>
  );
}
