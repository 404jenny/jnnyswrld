import './globals.css';
import Link from 'next/link';
import AskJenny from '@/components/AskJenny';

export const metadata = {
  metadataBase: new URL('https://jnnyswrld.vercel.app'),
  title: { default: 'Jenny, AI builder', template: '%s · Jenny, AI builder' },
  description: 'AI builder focused on AI solutions and enablement. I shipped a role-aware AI agent company-wide, built a bid-screening agent, and run my own AI tools every day. Try the live demos.',
  openGraph: {
    title: 'Jenny, AI builder',
    description: 'AI solutions and enablement. Shipped AI agents, live demos, and the story from labeling AI data to building with it.',
    url: 'https://jnnyswrld.vercel.app',
    siteName: 'JNNYSWRLD',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Jenny loves turning ideas into AI tools' }],
    type: 'website'
  },
  twitter: { card: 'summary_large_image', title: 'Jenny, AI builder', images: ['/og.png'] }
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
