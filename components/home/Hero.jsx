'use client';
import { useEffect, useRef, useState } from 'react';
import { starters, EMAIL } from '@/lib/chatbot';
import { answer } from '@/lib/match';
import Neural from './Neural';

const WORDS = ['AI agents', 'news feeds', 'life planners', 'interview coaches', 'knowledge hubs'];

function useTyped(words) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w = 0, i = words[0].length, del = true, t;
    const tick = () => {
      const word = words[w];
      if (del) { i--; if (i <= 0) { del = false; w = (w + 1) % words.length; } }
      else { i++; if (i >= words[w].length) { del = true; setText(words[w]); t = setTimeout(tick, 1800); return; } }
      setText(words[w].slice(0, Math.max(i, 0)) || ' ');
      t = setTimeout(tick, del ? 45 : 85);
    };
    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
  }, [words]);
  return text;
}

function withEmail(text) {
  const parts = text.split(EMAIL);
  if (parts.length === 1) return text;
  return parts.flatMap((p, i) => (i ? [<a key={i} href={`mailto:${EMAIL}`}>{EMAIL}</a>, p] : [p]));
}

export default function Hero({ name, title }) {
  const typed = useTyped(WORDS);
  const [q, setQ] = useState('');
  const [chat, setChat] = useState(null);
  const ref = useRef(null);

  const ask = (text) => {
    const t = text.trim().slice(0, 300);
    if (!t) return;
    const a = answer(t);
    setChat({ q: t, a: a.answer, next: a.next || starters.slice(0, 3) });
    setQ('');
  };
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty('--mx', `${e.clientX - r.left}px`);
    ref.current.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <header className="h3" ref={ref} onPointerMove={move}>
      <Neural />
      <div className="wrap h3in">
        <p className="pill"><i aria-hidden="true" />Hi, I&apos;m {name}, a self-taught {title}</p>
        <h1>
          I build <span className="typed" aria-hidden="true">{typed}</span>
          <span className="sr">AI tools</span>
          <br />that people actually use.
        </h1>
        <p className="h3sub">Ask me anything below, try my apps live, or scroll for the story.</p>

        <div className="askhero">
          <div className="termbar" aria-hidden="true"><i /><i /><i /><span>ask-jenny</span></div>
          <form onSubmit={(e) => { e.preventDefault(); ask(q); }}>
            <span className="prompt" aria-hidden="true">&gt;</span>
            <label htmlFor="heroask" className="sr">Ask about Jenny</label>
            <input id="heroask" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about my experience, projects or skills" maxLength={300} autoComplete="off" />
            <button type="submit" disabled={!q.trim()}>Ask</button>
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
      </div>
    </header>
  );
}
