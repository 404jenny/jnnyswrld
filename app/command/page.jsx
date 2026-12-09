import BackHome from '@/components/BackHome';
import DemoNote from '@/components/DemoNote';

export const metadata = { title: 'jnnyswrld, my command center', description: 'The planner I run my life from, built as a Claude app on Notion. Live demo with sample data.' };

const PARTS = [
  ['☀️', 'My day', 'A day ring that fills as habits get done, a top 3, morning and wind-down rituals, and drag-to-time-block scheduling.'],
  ['📅', 'Plans', 'Day, week, month, quarter and year calendars. Drag a task to another day and it moves in Notion too.'],
  ['✅', 'To-dos', 'A drag-and-drop board and 2027 goals with progress from their linked tasks.'],
  ['📈', 'Progress', 'A habit heatmap, trends that spot patterns in energy and habits, plus weekly and monthly reviews.'],
  ['📔', 'Dear diary', 'A scrapbook page a day: paper styles, washi tape, photos with crop and resize, and a writing prompt.'],
  ['🐷', 'Piggy bank', 'Bills that roll forward when paid, one-line spending logs that sort themselves, savings jars and runway.'],
  ['🐾', 'Pet corner', 'Walk tracking, vet and med reminders, and a pet sticker you can boop.'],
  ['🌍', 'My world', 'A fun log with ratings and a yearly Wrapped, skills, places to try, a vision board and a bucket list.']
];
const BUILT = [
  ['Notion is the source of truth', 'Every tab reads and writes my Notion databases through my own connector, so edits in either place show up in both.'],
  ['Nothing gets lost', 'Changes save on the device first and sync when Notion confirms. Offline edits survive a reload and never create duplicates.'],
  ['Made to be used all day', 'Search across everything, keyboard shortcuts, reminders before time blocks, four color themes and little celebrations.']
];

export default function Command() {
  return (
    <main className="wrap">
      <BackHome />
      <header className="intro">
        <h1>jnnyswrld, my command center</h1>
        <p>The planner I run my life from. My data lives in Notion, and I built a Claude app on top of it that makes planning, journaling and tracking feel fun instead of like a chore.</p>
      </header>
      <DemoNote>Live demo with sample data. Click around: check off habits, drag tasks, open the diary, switch themes. Nothing is saved.</DemoNote>
      <div className="demoframe">
        <div className="demobar"><i /><i /><i /><span>jnnyswrld</span><a href="/command-demo/index.html" target="_blank" rel="noopener">Open full screen ↗</a></div>
        <iframe src="/command-demo/index.html" title="jnnyswrld demo with sample data" loading="lazy" />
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
