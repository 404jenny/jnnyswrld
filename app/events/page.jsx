import BackHome from '@/components/BackHome';
import Link from 'next/link';
import Cover, { TOPIC_COLORS, parseDate } from '@/components/Cover';
import { getPublicEvents, notionConfigured } from '@/lib/notion';

export const revalidate = 300;
export const metadata = {
  title: 'Events',
  description: 'What I learned at AI meetups, demo nights and panels.'
};

const fmt = d => { const x = parseDate(d); return x ? x.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''; };

function Kicker({ e }) {
  const t = e.topics[0];
  return (
    <div className="kicker">
      {t && <span style={{ color: TOPIC_COLORS[t] || 'var(--acc)' }}>{t}</span>}
      {e.type && <span>{e.type}</span>}
    </div>
  );
}

export default async function EventsPage({ searchParams }) {
  const { topic = '' } = (await searchParams) || {};
  let events = [], failed = false;
  try { events = await getPublicEvents(); } catch { failed = true; }
  const topics = [...new Set(events.flatMap(e => e.topics))].sort();
  const list = topic ? events.filter(e => e.topics.includes(topic)) : events;
  const [f, ...rest] = list;

  return (
    <main className="wrap">
      <BackHome />
      <header className="intro">
        <h1>What I learned at AI events</h1>
        <p>Write-ups from meetups, demo nights and panels: what was presented, why it matters, and what I&apos;d do with it.</p>
      </header>

      {topics.length > 0 && (
        <nav className="tabs" aria-label="Topics">
          <Link className="ttab" href="/events" aria-current={!topic}>All</Link>
          {topics.map(t => <Link key={t} className="ttab" href={`/events?topic=${encodeURIComponent(t)}`} aria-current={t === topic}>{t}</Link>)}
        </nav>
      )}

      {!notionConfigured() && <p className="empty">Posts will appear here once the site is connected to Notion.</p>}
      {notionConfigured() && failed && <p className="empty">Posts couldn&apos;t load right now. Please try again in a few minutes.</p>}
      {notionConfigured() && !failed && !list.length && <p className="empty">No posts yet. Check back soon.</p>}

      {f && (
        <Link href={`/events/${f.id}`} className="feat">
          <Cover event={f} />
          <div>
            <Kicker e={f} />
            <h2>{f.title}</h2>
            {f.takeaways && <p>{f.takeaways}</p>}
            <div className="by"><span>{fmt(f.date)}</span>{f.host && <span>· {f.host}</span>}</div>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <div className="grid">
          {rest.map(e => (
            <Link key={e.id} href={`/events/${e.id}`} className="card">
              <Cover event={e} />
              <Kicker e={e} />
              <h3>{e.title}</h3>
              {e.takeaways && <p>{e.takeaways}</p>}
              <div className="by"><span>{fmt(e.date)}</span>{e.host && <span>· {e.host}</span>}</div>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
