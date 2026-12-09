import BackHome from '@/components/BackHome';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'AI Talk, my AI news feed', description: 'My AI news feed: Claude fills my Notion with AI stories three times a day. Live demo.' };

const PARTS = [
  ['📰', 'News', 'A front page with the day’s lead story and two columns of the wire. Each story has a plain-English and a technical breakdown, why it matters and a builder angle.'],
  ['🗞️', 'Digests', 'Daily and weekly digests with a one-line throughline and talking points.'],
  ['📈', 'Trends', '30 days of stories by category, so I can see what’s heating up.'],
  ['👀', 'Watchlist', 'Topics I follow, with alerts when an important story matches.'],
  ['🧠', 'Models', 'A tracker of new releases, updates and price changes across models.'],
  ['🔬', 'Research', 'Paper picks with the key idea and whether it’s practical yet.'],
  ['📖', 'Terms', 'An AI glossary in plain English that I mark off as I learn.'],
  ['🧰', 'Discover', 'Tools and repos to try, with cost and effort.']
];
const BUILT = [
  ['Fills itself', 'Scheduled tasks pull AI news three times a day into my Notion, with breakdowns and links to related terms and topics.'],
  ['Built for reading', 'A side reader, ⌘K search across everything, J/K keyboard shortcuts and swipe gestures on phones.'],
  ['Claude on every story', 'One tap asks Claude to explain a story for a meeting, suggest how a team could use it, or say what to watch next.']
];

export default function News() {
  return (
    <main className="wrap">
      <BackHome />
      <header className="intro">
        <h1>AI Talk, my AI news feed</h1>
        <p>How I keep up with AI. Scheduled pulls fill my Notion with the day’s stories, and I read them in a Claude app I built that looks like a calm newspaper front page.</p>
      </header>
      <DemoNote>Live demo with sample stories. Try the tabs, open a story, switch between plain and technical, press ⌘K. Nothing is saved.</DemoNote>
      <div className="demoframe">
        <div className="demobar"><i /><i /><i /><span>AI Talk</span><a href="/news-demo/index.html" target="_blank" rel="noopener">Open full screen ↗</a></div>
        <iframe src="/news-demo/index.html" title="AI Talk demo with sample stories" loading="lazy" style={{ background: '#fff' }} />
      </div>
      <h2 className="sec">What’s inside</h2>
      <div className="parts">
        {PARTS.map(([e, t, d]) => (
          <section className="panel" key={t}><h3><span aria-hidden="true">{e}</span> {t}</h3><p>{d}</p></section>
        ))}
      </div>
      <h2 className="sec">How it’s built</h2>
      <div className="parts three">
        {BUILT.map(([t, d]) => (
          <section className="panel" key={t}><h3>{t}</h3><p>{d}</p></section>
        ))}
      </div>
    </main>
  );
}
