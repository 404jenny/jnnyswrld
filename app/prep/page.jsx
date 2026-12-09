import PrepDemo from './PrepDemo';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'Interview Prep' };

export default function Prep() {
  return (
    <main className="wrap">
      <header className="intro">
        <h1>Interview Prep</h1>
        <p>A question bank and STAR outlines that Claude drafts from the job bank of my experience in Notion, plus a timed practice mode.</p>
      </header>
      <DemoNote />
      <PrepDemo />
    </main>
  );
}
