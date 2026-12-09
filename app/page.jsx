import Link from 'next/link';

const SECTIONS = [
  { href: '/work', n: '01', title: 'Work', text: 'Portfolio: the AI systems I build at work and on my own.' },
  { href: '/news', n: '02', title: 'AI News Feed', text: 'How I keep up with AI: automated pulls, explained plainly and technically.', demo: true },
  { href: '/events', n: '03', title: "What I've learned at AI events", text: 'Write-ups from the meetups, demo nights and panels I attend.' },
  { href: '/command', n: '04', title: 'Command Center', text: 'Goals, tasks, habits and weekly reviews in one system.', demo: true },
  { href: '/prep', n: '05', title: 'Interview Prep', text: 'Question bank, STAR outlines and timed practice.', demo: true }
];

export default function Home() {
  return (
    <main className="wrap">
      <header className="intro hero">
        <h1>JNNYSWRLD: my AI operating system</h1>
        <p>How I use AI every day and at work. One Notion workspace is the source of truth, and each project here is a window into it.</p>
      </header>
      <div className="pgrid home">
        {SECTIONS.map((s) => (
          <Link key={s.href} href={s.href} className="panel link">
            <span className="num">{s.n}</span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <span className="go">{s.demo ? 'Try the demo →' : 'Open →'}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
