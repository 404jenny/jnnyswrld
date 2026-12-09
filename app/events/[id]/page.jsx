import Link from 'next/link';
import { notFound } from 'next/navigation';
import Cover, { TOPIC_COLORS, parseDate } from '@/components/Cover';
import { getPublicEvent, getWriteup } from '@/lib/notion';

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const e = await getPublicEvent(id).catch(() => null);
  return e ? { title: e.title, description: e.takeaways || undefined } : { title: 'Event' };
}

function Runs({ runs }) {
  return runs.map((r, i) => {
    let node = r.text;
    if (r.bold) node = <strong>{node}</strong>;
    if (r.italic) node = <em>{node}</em>;
    return r.href ? <a key={i} href={r.href} target="_blank" rel="noopener noreferrer">{node}</a> : <span key={i}>{node}</span>;
  });
}

// Group list items so they render as real lists.
function Body({ blocks }) {
  const out = [];
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type === 'bulleted_list_item' || b.type === 'numbered_list_item') {
      const items = [];
      while (i < blocks.length && blocks[i].type === b.type) items.push(blocks[i++]);
      i--;
      const Tag = b.type === 'bulleted_list_item' ? 'ul' : 'ol';
      out.push(<Tag key={i}>{items.map((x, j) => <li key={j}><Runs runs={x.runs} /></li>)}</Tag>);
    } else if (b.type.startsWith('heading')) {
      out.push(<h3 key={i}><Runs runs={b.runs} /></h3>);
    } else if (b.type === 'quote') {
      out.push(<blockquote key={i}><Runs runs={b.runs} /></blockquote>);
    } else {
      out.push(<p key={i}><Runs runs={b.runs} /></p>);
    }
  }
  return out;
}

export default async function EventPost({ params }) {
  const { id } = await params;
  const e = await getPublicEvent(id).catch(() => null);
  if (!e) notFound();
  const blocks = await getWriteup(id).catch(() => []);
  const d = parseDate(e.date);
  const words = blocks.flatMap(b => b.runs.map(r => r.text)).join(' ').split(/\s+/).filter(Boolean).length;
  const t = e.topics[0];

  return (
    <article className="col">
      <Link href="/events" className="back">← All posts</Link>
      <div className="kicker">
        {t && <span style={{ color: TOPIC_COLORS[t] || 'var(--acc)' }}>{t}</span>}
        {e.type && <span>{e.type}</span>}
      </div>
      <h1>{e.title}</h1>
      <div className="by">
        {d && <span>{d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>}
        {e.host && <span>· {e.host}</span>}
        {words > 0 && <span>· {Math.max(1, Math.round(words / 220))} min read</span>}
      </div>
      <Cover event={e} wide />
      {e.takeaways && <p className="lede">{e.takeaways}</p>}
      {blocks.length > 0 && <div className="prose"><Body blocks={blocks} /></div>}
      {e.link && <p style={{ marginTop: 28 }}><a className="btn" href={e.link} target="_blank" rel="noopener noreferrer">Event page ↗</a></p>}
    </article>
  );
}
