import BackHome from '@/components/BackHome';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'Interview Coach, my rehearsal app', description: 'A rehearsal app for interview answers and STAR stories. Live demo with generic questions.' };

const PARTS = [
  ['🎯', 'Learn', 'One question at a time, with less help each step: read the full answer, then talking points, then short cues, then from memory. Spaced reviews bring it back before you forget.'],
  ['✍️', 'Quiz', 'Three drills: recall your points and tick what you got, pick the right point from a lineup, or put points in the order you’d say them. Missed points become weak spots.'],
  ['⭐', 'Stories', 'Know your STAR stories, retell them from memory, pick the best one for a question, then flex one story to fit many questions.'],
  ['🏢', 'Prepping for', 'Type the company, role and team once, and every answer fills them in. The same practice works for every interview.'],
  ['🗂️', 'Archive', 'Questions from past interviews stay readable for reference, but out of practice.']
];
const BUILT = [
  ['Written to be said', 'Each answer has three forms: what to say, talking points and brief cues, so practice moves from reading to speaking on your own.'],
  ['Voice and AI check', 'Record an answer and Claude ticks which points you covered, or scores a STAR answer part by part.'],
  ['Made for a phone', 'Big tap targets and one card at a time, for practicing in the car before an interview.']
];

export default function Prep() {
  return (
    <main className="wrap">
      <BackHome />
      <header className="intro">
        <h1>Interview Coach, my rehearsal app</h1>
        <p>How I get ready for interviews. A Claude app I built that turns my answers and STAR stories into practice: learn them step by step, quiz myself, and rehearse until they sound like me.</p>
      </header>
      <DemoNote>Live demo with sample questions and stories. Try Learn, switch to Quiz or Stories, or change the company in “Prepping for”. Nothing is saved.</DemoNote>
      <div className="demoframe">
        <div className="demobar"><i /><i /><i /><span>Interview Coach</span><a href="/prep-demo/index.html" target="_blank" rel="noopener">Open full screen ↗</a></div>
        <iframe src="/prep-demo/index.html" title="Interview Coach demo with sample questions" loading="lazy" style={{ background: '#173a33' }} />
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
