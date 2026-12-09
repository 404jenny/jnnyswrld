import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="wrap nf">
      <p className="meta"><span>page.jpg</span><span>0 objects found</span></p>
      <h1>Hmm, nothing to label here.</h1>
      <p>This page doesn’t exist, but my projects do.</p>
      <Link href="/" className="btn primary">Back to home</Link>
    </main>
  );
}
