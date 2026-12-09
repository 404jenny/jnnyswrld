import './globals.css';
import Link from 'next/link';
import AskJenny from '@/components/AskJenny';

export const metadata = {
  title: { default: 'JNNYSWRLD', template: '%s · JNNYSWRLD' },
  description: 'Jenny\'s AI operating system: how I use AI every day and at work.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <nav className="nav">
          <div className="wrap navin">
            <Link href="/" className="logo"><i />JNNYSWRLD</Link>
            <div className="navlinks">
              <Link href="/#experience">Work</Link>
              <Link href="/news">News</Link>
              <Link href="/events">Events</Link>
              <Link href="/command">Command</Link>
              <Link href="/prep">Prep</Link>
            </div>
          </div>
        </nav>
        {children}
        <footer className="foot">
          <div className="wrap">Built with Notion, Claude and Next.js · <a href="https://github.com/404jenny">GitHub</a></div>
        </footer>
        <AskJenny />
      </body>
    </html>
  );
}
