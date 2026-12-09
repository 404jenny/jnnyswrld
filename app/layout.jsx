import './globals.css';
import Link from 'next/link';
import AskJenny from '@/components/AskJenny';

export const metadata = {
  title: { default: 'JNNYSWRLD', template: '%s · JNNYSWRLD' },
  description: 'Jenny\'s AI operating system: how I use AI every day and at work.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" style={{ colorScheme: 'light' }}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Unbounded:wght@700&family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <nav className="nav">
          <div className="wrap navin">
            <Link href="/" className="logo"><i />JNNYSWRLD</Link>
            <div className="navlinks">
              <Link href="/#apps">Apps</Link>
              <Link href="/#xp">Releases</Link>
              <Link href="/news">News</Link>
              <Link href="/events">Events</Link>
              <Link href="/command">Command</Link>
              <Link href="/prep">Prep</Link>
              <Link href="/bids">Bids</Link>
              <Link href="/rag">RAG</Link>
            </div>
          </div>
        </nav>
        {children}
        <footer className="foot">
          <div className="wrap">
            <p>Built with Notion, Claude and Next.js. Code on <a href="https://github.com/404jenny">GitHub</a>.</p>
          </div>
        </footer>
        <AskJenny />
      </body>
    </html>
  );
}
