import Link from 'next/link';

export default function Home() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>JNNYSWRLD: my AI operating system</h1>
        <p>How I use AI every day and at work. One Notion workspace is the source of truth, and each project here is a window into it.</p>
      </header>
      <div className="grid">
        <Link href="/events" className="card">
          <h3>Events</h3>
          <p>Write-ups from the AI meetups, demo nights and panels I attend.</p>
        </Link>
      </div>
    </main>
  );
}
