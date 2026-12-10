'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { starters, EMAIL } from '@/lib/chatbot';
import { answer } from '@/lib/match';

const HELLO = {
  from: 'bot',
  text: 'Hi, I’m Jenny! Ask me anything about my work, projects or experience. What do you want to know?',
  next: starters
};

// Turns the email address in an answer into a tappable link.
function withEmail(text) {
  const parts = text.split(EMAIL);
  if (parts.length === 1) return text;
  return parts.flatMap((p, i) => (i ? [<a key={i} href={`mailto:${EMAIL}`}>{EMAIL}</a>, p] : [p]));
}

const ChatIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.2 3.6c-.5.4-1.3.1-1.3-.6V16A2.5 2.5 0 0 1 4 13.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
    <circle cx="8.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="12" cy="9.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="9.5" r="1.1" fill="currentColor"/>
  </svg>
);
export { ChatIcon };

export default function AskJenny() {
  const path = usePathname();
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
  useEffect(() => {
    const h = () => setOpen(true);
    window.addEventListener('open-ask', h);
    return () => window.removeEventListener('open-ask', h);
  }, []);
  const last = msgs[msgs.length - 1];

  return (
    <>
      {open && (
        <section className="askbox" role="dialog" aria-label="Ask about Jenny">
          <header>
            <div><b>Ask about Jenny</b><span>Scripted answers, in my own words</span></div>
            <button className="x" aria-label="Close chat" onClick={() => setOpen(false)}>×</button>
          </header>
          <div className="log" ref={logRef} aria-live="polite">
            {msgs.map((m, i) => <p key={i} className={m.from}>{withEmail(m.text)}</p>)}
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
      <button className={`askfab${open ? ' on' : ''}`} aria-expanded={open} aria-label={open ? 'Close chat' : 'Ask about Jenny'} onClick={() => setOpen((o) => !o)}>
        {open ? <span aria-hidden="true" className="fabx">×</span> : <ChatIcon />}
        <span className="fablab" aria-hidden="true">{open ? 'Close' : 'Ask about Jenny'}</span>
      </button>
    </>
  );
}
