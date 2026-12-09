'use client';
import { useState } from 'react';
import { news, models, talkingPoints } from '@/lib/demo-data';

const TOPICS = ['All', ...new Set(news.map((n) => n.topic))];

export default function NewsDemo() {
  const [topic, setTopic] = useState('All');
  const [mode, setMode] = useState('plain');
  const [saved, setSaved] = useState([]);
  const list = news.filter((n) => topic === 'All' || n.topic === topic);
  const toggle = (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div className="split">
      <section>
        <div className="toolbar">
          <div className="tabs flat" role="tablist">
            {TOPICS.map((t) => (
              <button key={t} className="ttab" aria-current={t === topic} onClick={() => setTopic(t)}>{t}</button>
            ))}
          </div>
          <div className="seg" role="group" aria-label="Explanation style">
            <button aria-pressed={mode === 'plain'} onClick={() => setMode('plain')}>Plain</button>
            <button aria-pressed={mode === 'tech'} onClick={() => setMode('tech')}>Technical</button>
          </div>
        </div>
        <div className="stack">
          {list.map((n) => (
            <article key={n.id} className="panel">
              <div className="kicker">
                <span>{n.topic}</span><span>· {n.time}</span><span>· {n.sources} {n.sources === 1 ? "source" : "sources"}</span>
                {n.hot && <span className="hot">Big story</span>}
              </div>
              <h3>{n.title}</h3>
              <p>{mode === 'plain' ? n.plain : n.tech}</p>
              <p className="why"><b>Why it matters:</b> {n.why}</p>
              <button className="btn sm" aria-pressed={saved.includes(n.id)} onClick={() => toggle(n.id)}>
                {saved.includes(n.id) ? '✓ On watchlist' : '+ Watchlist'}
              </button>
            </article>
          ))}
        </div>
      </section>
      <aside className="side">
        <div className="panel">
          <h4>Watchlist</h4>
          {saved.length === 0
            ? <p className="muted">Save a story to follow it.</p>
            : <ul>{saved.map((id) => <li key={id}>{news.find((n) => n.id === id).title}</li>)}</ul>}
        </div>
        <div className="panel">
          <h4>Model tracker</h4>
          <ul className="plain">
            {models.map((m) => <li key={m.name}><b>{m.name}</b><span className="muted"> · {m.type}</span><br />{m.note}</li>)}
          </ul>
        </div>
        <div className="panel">
          <h4>This week's talking points</h4>
          <ol>{talkingPoints.map((t) => <li key={t}>{t}</li>)}</ol>
        </div>
      </aside>
    </div>
  );
}
