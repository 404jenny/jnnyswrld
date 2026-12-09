'use client';
import { useEffect, useRef, useState } from 'react';
import { starters } from '@/lib/chatbot';
import { answer } from '@/lib/match';

const HELLO = {
  from: 'bot',
  text: 'Hi! I can answer questions about Jenny’s experience, projects and skills. What would you like to know?',
  next: starters
};

export default function AskJenny() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([HELLO]);
  const [draft, setDraft] = useState('');
  const logRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, open]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = (q) => {
    const text = q.trim().slice(0, 300);
    if (!text) return;
    const a = answer(text);
    setMsgs((m) => [...m, { from: 'me', text }, { from: 'bot', text: a.answer, next: a.next }]);
    setDraft('');
  };
  const last = msgs[msgs.length - 1];

  return (
    <>
      {open && (
        <section className="askbox" role="dialog" aria-label="Ask about Jenny">
          <header>
            <div><b>Ask about Jenny</b><span>Answers come only from info Jenny wrote</span></div>
            <button className="x" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
          </header>
          <div className="log" ref={logRef} aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={m.from}>{m.text}</p>)}
          </div>
          {last.next && (
            <div className="sugs">
              {last.next.map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}
            </div>
          )}
          <form onSubmit={(e) => { e.preventDefault(); ask(draft); }}>
            <input ref={inputRef} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask a question…" aria-label="Your question" maxLength={300} />
            <button type="submit" aria-label="Send" disabled={!draft.trim()}>↑</button>
          </form>
        </section>
      )}
      <button className="askfab" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? 'Close' : 'Ask about Jenny'}
      </button>
    </>
  );
}
