import NewsDemo from './NewsDemo';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'AI News Feed' };

export default function News() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>AI News Feed</h1>
        <p>How I keep up with AI. Scheduled pulls three times a day fill my Notion with stories, each explained in plain terms and technical terms, plus why it matters.</p>
      </header>
      <DemoNote />
      <NewsDemo />
    </main>
  );
}
